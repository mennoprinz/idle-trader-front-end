import { TOWNS, getPrice } from '../data/towns'

/**
 * Combines static town blueprints with dynamic user state.
 */
export function hydrateTown(id, state) {
  const config = TOWNS[id]
  const playerTown = state.towns[id]

  // If the player doesn't own this town yet, return its locked state configuration
  if (!playerTown || !playerTown.owned) {
    return {
      id,
      name: config.name,
      unlockCost: config.unlockCost,
      owned: false,
    }
  }

  // 1. Gather all unique resources this town interacts with based on its slots
  const uniqueResources = new Set()
  Object.values(config.slots).forEach((slot) => {
    if (slot.output) uniqueResources.add(slot.output)
    if (slot.input) {
      if (Array.isArray(slot.input)) {
        slot.input.forEach((item) => uniqueResources.add(item))
      } else {
        uniqueResources.add(slot.input)
      }
    }
  })

  // 2. Generate local inventory objects dynamically using the unique resource list
  const inventory = {}
  uniqueResources.forEach((resKey) => {
    const currentAmount = playerTown?.inventory?.[resKey]?.amount ?? 0
    inventory[resKey] = {
      amount: currentAmount,
      maxAmount: config.maxStorage,
    }
  })

  // 3. Generate market prices and threshold configurations dynamically
  const localPrices = {}
  const marketActive = {}
  const marketThresholds = {}

  uniqueResources.forEach((resKey) => {
    localPrices[resKey] = getPrice(resKey)
    marketActive[resKey] = playerTown.market?.active?.[resKey] ?? true
    marketThresholds[resKey] = playerTown.market?.thresholds?.[resKey] ?? 0
  })

  // 4. Hydrate the town slots with current worker counts
  const slots = {}
  Object.entries(config.slots).forEach(([slotKey, slotConfig]) => {
    slots[slotKey] = {
      ...slotConfig,
      workers: playerTown.slots?.[slotKey]?.workers ?? 0,
    }
  })

  // 5. Construct full hydrated object
  return {
    id,
    name: config.name,
    owned: true,
    unlockCost: config.unlockCost,
    inventory,
    slots,
    market: {
      workers: playerTown.market?.workers ?? 0,
      progress: playerTown.market?.progress ?? 0,
      thresholds: marketThresholds,
      active: marketActive,
    },
    localPrices,
    tradeRoutes: playerTown.tradeRoutes || [],
  }
}
