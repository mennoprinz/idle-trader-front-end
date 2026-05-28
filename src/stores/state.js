import { defineStore } from 'pinia'
import { TOWNS } from '../data/towns'
import { hydrateTown } from '../utils/gameHydrator'
import { purchaseTown } from './actions/town'
import { tradeActions } from './actions/tradeRoute'
import { workerActions, workerGetters } from './actions/worker'
import { tick } from './tick'

export const useGameStore = defineStore('state', {
  state: () => ({
    gold: 1500,
    totalWorkers: 10,
    skills: {
      woodcutting: { level: 1, xp: 0 },
      mining: { level: 1, xp: 0 },
      farming: { level: 1, xp: 0 },
      milling: { level: 1, xp: 0 },
      smelting: { level: 1, xp: 0 },
      logistics: { level: 1, xp: 0 },
      merchanting: { level: 1, xp: 0 },
      commerce: { level: 1, xp: 0 },
      carpentry: { level: 1, xp: 0 },
      masonry: { level: 1, xp: 0 },
      weaving: { level: 1, xp: 0 },
    },
    // The state now only stores values that change during gameplay.
    towns: {
      oakhaven: {
        owned: true,
        inventory: {
          wood: { amount: 50 },
          grain: { amount: 50 },
          flour: { amount: 50 },
        },
        market: {
          workers: 0,
          progress: 0,
          thresholds: { wood: 10, grain: 10, flour: 10 },
          active: { wood: true, grain: true, flour: true },
        },
        tradeRoutes: [],
        slots: {
          forest: { workers: 0 },
          gristmill: { workers: 0 },
        },
      },
    },
  }),

  getters: {
    ...workerGetters,

    // Passes each town ID through the hydrator engine to combine config + state
    townList: (state) => {
      return Object.keys(TOWNS).map((id) => hydrateTown(id, state))
    },

    getTown: (state) => (id) => {
      if (!TOWNS[id]) return null
      return hydrateTown(id, state)
    },

    ownedTowns: (state, getters) => {
      return getters.townList.filter((town) => town.owned)
    },
  },

  actions: {
    initResourceInTown(townId, resourceName) {
      const townState = this.towns[townId]
      if (townState && !townState.inventory[resourceName]) {
        townState.inventory[resourceName] = createResourceState(townId, resourceName)
      }
    },
    addXp(skillName, amount) {
      const skill = this.skills[skillName]
      if (!skill) return
      skill.xp += amount
      const xpToLevel = Math.floor(100 * Math.pow(1.15, skill.level - 1))
      if (skill.xp >= xpToLevel) {
        skill.xp -= xpToLevel
        skill.level++
      }
    },
    ...tradeActions,
    ...workerActions,
    purchaseTown,
    tick,
  },
})
