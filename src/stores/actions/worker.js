export const workerActions = {
  assignWorker(townId, slotKey, amount) {
    // 1. Target the raw mutable save-state object directly
    const playerTown = this.towns[townId]
    if (!playerTown || !playerTown.owned) return

    // Ensure the state nested paths exist cleanly before writing
    if (!playerTown.slots) playerTown.slots = {}
    if (!playerTown.slots[slotKey]) playerTown.slots[slotKey] = { workers: 0 }

    const slot = playerTown.slots[slotKey]

    // 2. Perform assignments matching the reactive state boundary
    if (amount > 0 && this.unassignedWorkers > 0) {
      slot.workers += 1
    } else if (amount < 0 && slot.workers > 0) {
      slot.workers -= 1
    }
  },

  assignMarketWorker(townId, amount) {
    const playerTown = this.towns[townId]
    if (!playerTown || !playerTown.owned) return

    if (!playerTown.market) {
      playerTown.market = { workers: 0, progress: 0 }
    }

    if (amount > 0 && this.unassignedWorkers > 0) {
      playerTown.market.workers += 1
    } else if (amount < 0 && playerTown.market.workers > 0) {
      playerTown.market.workers -= 1
    }
  },
}

export const workerGetters = {
  unassignedWorkers(state) {
    let assigned = 0

    // Using state.towns directly here avoids looping over unowned configuration presets
    Object.values(state.towns).forEach((town) => {
      if (!town.owned) return

      // 1. Gather all production slots allocations
      if (town.slots) {
        Object.values(town.slots).forEach((slot) => {
          assigned += slot.workers || 0
        })
      }

      // 2. Add active trade route drivers
      if (town.tradeRoutes) {
        town.tradeRoutes.forEach((route) => {
          assigned += route.workers || 0
        })
      }

      // 3. Add active marketplace brokers
      if (town.market) {
        assigned += town.market.workers || 0
      }
    })

    return state.totalWorkers - assigned
  },
}
