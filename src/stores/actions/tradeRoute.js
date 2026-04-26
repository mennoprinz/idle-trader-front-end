export const tradeActions = {
createTradeRoute(originId, destId, resource, workers) {
  const origin = this.towns.find(t => t.id === originId);

  // 1. Basic validation: Does the town exist?
  if (!origin) {
    return { success: false, message: "Origin town not found." };
  }

  // 2. Enforce the "1 worker" rule
  const assignedWorkers = 1;

  // 3. Calculate capacity (Capacity = 10 + (Logistics Level * 2))
  const capacity = assignedWorkers * (10 + (this.skills.logistics.level * 2));

  // 4. Resource Check (Handling the { amount: X } structure)
  // We use optional chaining (?.) to safely check if resources and the specific resource exist
  const resourceData = origin.inventory[resource];
  const availableAmount = resourceData ? resourceData.amount : 0;

  console.log(availableAmount, capacity)
  if (availableAmount < capacity) {
    console.warn(`Insufficient ${resource}. Need ${capacity}, but only have ${availableAmount}.`);
    return {
      success: false,
      message: `Not enough ${resource} (Needs ${capacity})`
    };
  }

  // 5. Deduct resources from the nested .amount property
  origin.inventory[resource].amount -= capacity;

  // 6. Initialize the trade route
  origin.tradeRoutes.push({
    id: Date.now(),
    destId,
    resource,
    workers: assignedWorkers,
    progress: 0,
    status: 'loading',
    isCancelling: false,
    capacity: capacity,
    speed: 1 + (this.skills.logistics.level * 0.2)
  });

  return { success: true };
},

  cancelTradeRoute(townId, routeId) {
    const town = this.towns.find(t => t.id === townId);
    const route = town.tradeRoutes.find(r => r.id === routeId);
    if (!route) return;
    if (route.status === 'loading') {
      town.tradeRoutes = town.tradeRoutes.filter(r => r.id !== routeId);
    } else {
      route.isCancelling = true;
      route.status = 'returning';
    }
  }
}
