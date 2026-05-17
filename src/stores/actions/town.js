import { TOWNS } from '../../data/towns'

export function purchaseTown(townId) {
  const config = TOWNS[townId]
  if (!config || this.towns[townId]?.owned) return
  if (this.gold < config.unlockCost) return

  this.gold -= config.unlockCost

  this.towns[townId] = {
    owned: true,
    inventory: {},
    market: { workers: 0, progress: 0, thresholds: {}, active: {} },
    tradeRoutes: [],
    slots: {},
  }
}
