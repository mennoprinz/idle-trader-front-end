import { assign_worker_to_production_slot } from '@/api/game'

// -- SETTERS --
export const workerActions = {
    async assignWorker(townId, slotId, workerDelta) {
        this.isAssigningWorker = true
        this.assignWorkerError = null

        try {
            const gameState = await assign_worker_to_production_slot(townId, slotId, workerDelta)
            this.$patch({
                gold: gameState.gold,
                totalWorkers: gameState.totalWorkers,
                skills: gameState.skills,
                towns: gameState.towns,
                upgrades: gameState.upgrades,
                modifiers: gameState.modifiers,
            })
        } catch (error) {
            console.log(error)
            this.assignWorkerError = error.message
            return false
        } finally {
            this.isAssigningWorker = false
        }

        return true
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
