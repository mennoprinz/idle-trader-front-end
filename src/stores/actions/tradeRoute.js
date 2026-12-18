import { GAME_CONFIG } from '@/config/game'

export const tradeActions = {
    getMultipliers(logisticsLevel, workerAmount) {
        return {
            capacity:
                workerAmount *
                (GAME_CONFIG.TRADE_ROUTES.BASE_CAPACITY +
                    logisticsLevel * GAME_CONFIG.TRADE_ROUTES.CAPACITY_MULTIPLIER),
            speed:
                GAME_CONFIG.TRADE_ROUTES.BASE_SPEED +
                logisticsLevel * GAME_CONFIG.TRADE_ROUTES.SPEED_MULTIPLIER,
        }
    },

    createTradeRoute(fromTownId, toTownId, resourceName) {
        const origin = this.getTown(fromTownId)
        if (!origin) return { success: false, message: 'Origin town not found.' }

        //For now its capped at 1, maybe we can assign more workers to a trade route?
        const assignedWorkers = 1
        const { capacity, speed } = this.getMultipliers(
            this.skills.logistics.level,
            assignedWorkers,
        )

        // 2. Resource Validation
        const resourceData = origin.inventory[resourceName]
        if (!resourceData || resourceData.amount < capacity) {
            return {
                success: false,
                message: `Need ${capacity} ${resourceName}, but only have ${resourceData?.amount || 0}.`,
            }
        }

        // 3. Check Global Workers (if applicable)
        if (this.unassignedWorkers <= 0) {
            return { success: false, message: 'No workers available!' }
        }

        // 4. Execution
        this.towns[fromTownId].inventory[resourceName].amount -= capacity

        origin.tradeRoutes.push({
            id: Date.now(),
            destId: toTownId,
            resource: resourceName,
            workers: assignedWorkers,
            progress: 0,
            status: 'loading',
            isCancelling: false,
            capacity,
            speed: speed,
        })

        return { success: true }
    },

    cancelTradeRoute(townId, routeId) {
        const town = this.getTown(townId)
        const route = town.tradeRoutes.find((r) => r.id === routeId)

        if (!route) return
        route.isCancelling = true
        route.status = 'returning'
    },
}
