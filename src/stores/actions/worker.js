// -- SETTERS --
export const workerActions = {
  assignWorker(townId, slotKey, amount) {
    const playerTown = this.towns[townId]
    if (!playerTown || !playerTown.owned) return

    if (!playerTown.slots[slotKey]) {
      this.towns[townId].slots = { ...playerTown.slots, [slotKey]: { workers: 0 } }
    }

    const slot = playerTown.slots[slotKey]

    if (amount > 0 && this.unassignedWorkers > 0) slot.workers += 1
    else if (amount < 0 && slot.workers > 0) slot.workers -= 1
  },

  assignMarketWorker(townId, amount) {
    const playerTown = this.towns[townId]
    if (!playerTown || !playerTown.owned) return

    if (amount > 0 && this.unassignedWorkers > 0) playerTown.market.workers += 1
    else if (amount < 0 && playerTown.market.workers > 0) playerTown.market.workers -= 1
  },
  toggleMarketResource(townId, resourceKey) {
    const market = this.towns[townId].market
    market.active[resourceKey] = !market.active[resourceKey]
  },
  updateMarketThreshold(townId, resourceKey, value) {
    // Ensure it doesn't drop below 0
    const safeValue = Math.max(0, isNaN(value) ? 0 : value)
    this.towns[townId].market.thresholds[resourceKey] = safeValue
  },
}

// -- GETTERS --
export const workerGetters = {
  unassignedWorkers(state) {
    let assigned = 0
    Object.values(state.towns).forEach((town) => {
      if (!town.owned) return
      Object.values(town.slots || {}).forEach((s) => (assigned += s.workers || 0))
      if (town.market) assigned += town.market.workers || 0
      if (town.tradeRoutes) town.tradeRoutes.forEach((r) => (assigned += r.workers || 0))
    })
    return state.totalWorkers - assigned
  },
}
