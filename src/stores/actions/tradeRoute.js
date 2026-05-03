export const tradeActions = {
  createTradeRoute(originId, destId, resourceName) {
    const origin = this.towns.find((t) => t.id === originId)
    if (!origin) return { success: false, message: 'Origin town not found.' }

    // 1. Calculate Capacity centrally
    const assignedWorkers = 1
    const capacity = assignedWorkers * (10 + this.skills.logistics.level * 2)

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

    // 4. Execution (Atomic updates)
    resourceData.amount -= capacity
    this.unassignedWorkers -= assignedWorkers // Logic for the worker cost

    origin.tradeRoutes.push({
      id: Date.now(),
      destId,
      resource: resourceName,
      workers: assignedWorkers,
      progress: 0,
      status: 'loading',
      isCancelling: false,
      capacity,
      speed: 1 + this.skills.logistics.level * 0.2,
    })

    return { success: true }
  },

  cancelTradeRoute(townId, routeId) {
    const town = this.towns.find((t) => t.id === townId)
    const route = town.tradeRoutes.find((r) => r.id === routeId)
    if (!route) return
    if (route.status === 'loading') {
      town.tradeRoutes = town.tradeRoutes.filter((r) => r.id !== routeId)
    } else {
      route.isCancelling = true
      route.status = 'returning'
    }
  },
}
