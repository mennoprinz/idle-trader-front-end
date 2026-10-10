import { hydrateTown } from '@/utils/gameHydrator'
import { TOWNS } from '../../data/towns'

export const townActions = {
  purchaseTown(townId) {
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
  },
}

export const townGetters = {
  townList: (state) => {
    return Object.keys(TOWNS).map((id) => hydrateTown(id, state))
  },

  getTown: (state) => (id) => {
    if (!TOWNS[id]) return null
    return hydrateTown(id, state)
  },

  ownedTowns: (getters) => {
    return getters.townList.filter((town) => town.owned)
  },
}
