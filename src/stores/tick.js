function processTownProduction(state, town) {
  Object.values(town.slots).forEach((productionSlot) => {
    const { workers, input: inputKey, output: outputKey, skill } = productionSlot
    if (workers <= 0) return

    const outputInventory = town.inventory[outputKey]
    if (!outputInventory) return

    // 1. Capacity Check: Don't produce if the warehouse is full
    if (outputInventory.amount >= outputInventory.maxAmount) return

    // Standardize inputKey into an array so we can treat single strings and arrays identically
    const inputs = inputKey ? (Array.isArray(inputKey) ? inputKey : [inputKey]) : []
    const hasInputRequirement = inputs.length > 0

    if (hasInputRequirement) {
      // 2. Resource Check: Ensure we have enough of EVERY required raw material
      const hasEnoughMaterials = inputs.every((resKey) => {
        const inputInventory = town.inventory[resKey]
        return inputInventory && inputInventory.amount >= workers
      })

      if (hasEnoughMaterials) {
        // Consume 1:1 per worker for every input item in the recipe
        inputs.forEach((resKey) => {
          // Mutate the reactive store state via reference
          state.towns[town.id].inventory[resKey].amount -= workers
        })

        // Calculate maximum amount we can fit in the storage
        const producedAmount = Math.min(workers, outputInventory.maxAmount - outputInventory.amount)

        // Update store state
        state.towns[town.id].inventory[outputKey].amount += producedAmount
        state.addXp(skill, workers * 1.5)
      }
    } else {
      // 3. Gathering: No input needed (e.g., Woodcutting, Mining)
      const gatheredAmount = Math.min(workers, outputInventory.maxAmount - outputInventory.amount)

      if (state.towns[town.id].inventory[outputKey] === undefined) {
        //TODO: fix hardcoded maxAmount
        state.towns[town.id].inventory[outputKey] = { amount: 0, maxAmount: 100 }
      }

      // Update store state
      state.towns[town.id].inventory[outputKey].amount += gatheredAmount
      state.addXp(skill, workers * 1.0)
    }
  })
}

/**
 * Processes the marketplace progress bar and sales.
 */
function processMarketSales(state, town) {
  const { market } = town
  if (market.workers <= 0) return

  // Progress logic: Commerce level grants a 10% bonus per level
  const commerceBonus = 10 + state.skills.commerce.level * 0.1

  // Mutate progress directly in store state
  state.towns[town.id].market.progress += commerceBonus * market.workers

  // Check if the "Trade Cycle" is complete
  if (state.towns[town.id].market.progress >= 100) {
    let totalGoldEarned = 0

    Object.keys(town.inventory).forEach((resourceKey) => {
      const resource = town.inventory[resourceKey]
      const isSellingEnabled = market.active[resourceKey]
      const sellThreshold = market.thresholds[resourceKey]

      // Ensure item is toggled ON and we are above the "Keep" threshold
      if (isSellingEnabled && resource.amount > sellThreshold) {
        const surplus = resource.amount - sellThreshold
        const maxSellCapacity = 5 * market.workers

        const amountToSell = Math.min(surplus, maxSellCapacity)
        const unitPrice = town.localPrices[resourceKey] || 1

        totalGoldEarned += amountToSell * unitPrice

        // Mutate store state inventory directly
        state.towns[town.id].inventory[resourceKey].amount -= amountToSell
      }
    })

    if (totalGoldEarned > 0) {
      state.gold += totalGoldEarned
      state.addXp('commerce', Math.floor(totalGoldEarned / 10))
    }

    state.towns[town.id].market.progress = 0 // Reset cycle
  }
}

function processTradeRoutes(state, town) {
  // Access dynamic array directly from state to safely splice
  const playerTownState = state.towns[town.id]
  if (!playerTownState || !playerTownState.tradeRoutes) return

  for (let i = playerTownState.tradeRoutes.length - 1; i >= 0; i--) {
    const route = playerTownState.tradeRoutes[i]

    // 1. Progress the bar based on the route's calculated speed
    route.progress += 10 + (route.speed || 0)

    if (route.progress >= 100) {
      // Arrived at destination
      const destTownState = state.towns[route.destId]

      if (destTownState) {
        const res = route.resource

        // Fetch dynamic data from the hydrator getter to calculate current max storage constraints
        const destTownHydrated = state.getTown(route.destId)
        const maxAmount = destTownHydrated?.inventory?.[res]?.maxAmount || 100

        // 2. Safely initialize the nested resource object structure inside the raw state if it's missing
        if (!destTownState.inventory[res] || typeof destTownState.inventory[res] !== 'object') {
          destTownState.inventory[res] = { amount: 0, maxAmount: maxAmount }
        }

        // 3. Extract the current raw number cleanly out of the state object
        const resourceItem = destTownState.inventory[res]
        const currentAmount = resourceItem.amount || 0

        // 4. Update the property directly (Vue 3 tracks this safely because the structure is initialized)
        resourceItem.amount = Math.min(maxAmount, currentAmount + route.capacity)

        state.addXp('logistics', Math.floor(route.capacity / 2))
      }

      route.progress = 0

      // Return your worker to pool and remove route
      state.totalWorkers += 1
      playerTownState.tradeRoutes.splice(i, 1)
    }

    //TODO: cancelling a route doesn't really work yet when we enable "auto" trading
  }
}

export function tick() {
  // Loops through hydrated list to do calculations, but updates raw state inside handlers
  this.townList.forEach((town) => {
    if (!town.owned) return

    processTownProduction(this, town)
    processMarketSales(this, town)
    processTradeRoutes(this, town)
  })
}
