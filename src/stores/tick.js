function processTownProduction(state, town) {
  Object.values(town.slots).forEach((productionSlot) => {
    const { workers, input: inputKey, output: outputKey, skill } = productionSlot;

    if (workers <= 0) return;

    const outputInventory = town.inventory[outputKey];

    // 1. Capacity Check: Don't produce if the warehouse is full
    if (outputInventory.amount >= outputInventory.maxAmount) return;

    const hasInputRequirement = !!inputKey;

    if (hasInputRequirement) {
      const inputInventory = town.inventory[inputKey];

      // 2. Resource Check: Ensure we have enough raw materials
      // Production rate is 1:1 per worker
      if (inputInventory.amount >= workers) {
        inputInventory.amount -= workers;

        const producedAmount = Math.min(workers, outputInventory.maxAmount - outputInventory.amount);
        outputInventory.amount += producedAmount;

        state.addXp(skill, workers * 1.5);
      }
    } else {
      // 3. Gathering: No input needed (e.g., Woodcutting, Mining)
      const gatheredAmount = Math.min(workers, outputInventory.maxAmount - outputInventory.amount);
      outputInventory.amount += gatheredAmount;

      state.addXp(skill, workers * 1.0);
    }
  });
}

/**
 * Processes the marketplace progress bar and sales.
 * Fixed: Now correctly accesses town.inventory[res].amount
 */
function processMarketSales(state, town) {
  const { market } = town;
  if (market.workers <= 0) return;

  // Progress logic: Commerce level grants a 10% bonus per level
  const commerceBonus = 1 + (state.skills.commerce.level * 0.1);
  market.progress += commerceBonus * market.workers;

  // Check if the "Trade Cycle" is complete
  if (market.progress >= 100) {
    let totalGoldEarned = 0;

    Object.keys(town.inventory).forEach((resourceKey) => {
      const resource = town.inventory[resourceKey];
      const isSellingEnabled = market.active[resourceKey];
      const sellThreshold = market.thresholds[resourceKey] || 0;

      // Ensure item is toggled ON and we are above the "Keep" threshold
      if (isSellingEnabled && resource.amount > sellThreshold) {
        const surplus = resource.amount - sellThreshold;
        const maxSellCapacity = 5 * market.workers;

        const amountToSell = Math.min(surplus, maxSellCapacity);
        const unitPrice = town.localPrices[resourceKey] || 1;

        totalGoldEarned += amountToSell * unitPrice;
        resource.amount -= amountToSell;
      }
    });

    if (totalGoldEarned > 0) {
      state.gold += totalGoldEarned;
      state.addXp('commerce', Math.floor(totalGoldEarned / 2));
    }

    market.progress = 0; // Reset cycle
  }
}

function processTradeRoutes(state, town) {
  if (!town.tradeRoutes) return;

  for (let i = town.tradeRoutes.length - 1; i >= 0; i--) {
    const route = town.tradeRoutes[i];

    // 1. Progress the bar based on the route's calculated speed
    route.progress += route.speed;

    if (route.progress >= 100) {
      if (route.status === 'loading') {
        // Finished loading, start travel
        route.status = 'outgoing';
        route.progress = 0;
      }
      else if (route.status === 'outgoing') {
        // Arrived at destination
        const destTown = state.towns.find(t => t.id === route.destId);
        if (destTown) {
          const res = route.resource;
          // Ensure destination inventory slot exists
          if (!destTown.inventory[res]) destTown.inventory[res] = { amount: 0, maxAmount: 100 };

          // Deliver the capacity
          destTown.inventory[res].amount = Math.min(
            destTown.inventory[res].maxAmount,
            destTown.inventory[res].amount + route.capacity
          );
        }
        route.status = 'returning';
        route.progress = 0;
      }
      else if (route.status === 'returning') {
        // Back home: Return the worker and remove route
        state.unassignedWorkers += 1;
        town.tradeRoutes.splice(i, 1);
      }
    }
  }
}

export function tick() {
  // Use 'this' context if this function is bound to your main store/engine
  this.towns.forEach((town) => {
    if (!town.owned) return;

    processTownProduction(this, town);
    processMarketSales(this, town);
    processTradeRoutes(this, town);
  });
}
