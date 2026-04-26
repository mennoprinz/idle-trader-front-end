export const workerActions = {
    assignWorker(townId, slotKey, amount) {
      const town = this.towns.find(t => t.id === townId);
      const slot = town.slots[slotKey];
      if (amount > 0 && this.unassignedWorkers > 0) slot.workers += amount;
      else if (amount < 0 && slot.workers > 0) slot.workers -= 1;
    },

    assignMarketWorker(townId, amount) {
      const town = this.towns.find(t => t.id === townId);
      if (amount > 0 && this.unassignedWorkers > 0) town.market.workers += amount;
      else if (amount < 0 && town.market.workers > 0) town.market.workers -= 1;
    }
};

export const workerGetters = {
  unassignedWorkers(state) {
    let assigned = 0;
    state.towns.forEach(town => {
      // 1. Production Slots
      Object.values(town.slots).forEach(slot => assigned += slot.workers);
      // 2. Trade Routes
      town.tradeRoutes.forEach(route => assigned += route.workers || 0);
      // 3. Market
      assigned += town.market.workers;
    });
    return state.totalWorkers - assigned;
  }
};
