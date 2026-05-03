import { defineStore } from 'pinia'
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
    },
    towns: [
      {
        id: 'oakhaven',
        name: 'Oakhaven',
        owned: true,
        unlockCost: 0,
        inventory: {
          wood: { amount: 50, maxAmount: 100 },
          ore: { amount: 50, maxAmount: 100 },
          grain: { amount: 50, maxAmount: 100 },
          flour: { amount: 50, maxAmount: 100 },
          metal: { amount: 50, maxAmount: 100 },
        },
        slots: {
          forest: { workers: 0, output: 'wood', skill: 'woodcutting' },
          mine: { workers: 0, output: 'ore', skill: 'mining' },
          farm: { workers: 0, output: 'grain', skill: 'farming' },
        },
        market: {
          workers: 0,
          progress: 0,
          thresholds: { wood: 10, ore: 10, grain: 10, flour: 10, metal: 10 },
          active: { wood: true, ore: true, grain: true, flour: true, metal: true },
        },
        localPrices: { wood: 2, ore: 4, grain: 1, flour: 6, metal: 12 },
        tradeRoutes: [],
      },
      {
        id: 'riverend',
        name: 'Riverend',
        owned: false,
        unlockCost: 1500,
        inventory: {
          wood: { amount: 0, maxAmount: 100 },
          ore: { amount: 0, maxAmount: 100 },
          grain: { amount: 0, maxAmount: 100 },
          flour: { amount: 0, maxAmount: 100 },
          metal: { amount: 0, maxAmount: 100 },
        },
        slots: {
          windmill: { workers: 0, input: 'grain', output: 'flour', skill: 'milling' },
          smelter: { workers: 0, input: 'ore', output: 'metal', skill: 'smelting' },
        },
        market: {
          workers: 0,
          progress: 0,
          thresholds: { wood: 10, ore: 10, grain: 10, flour: 10, metal: 10 },
          active: { wood: true, ore: true, grain: true, flour: true, metal: true },
        },
        buyPrices: { wood: 4, grain: 2, flour: 12, metal: 25 },
        localPrices: { wood: 2, ore: 4, grain: 1, flour: 6, metal: 12 },
        tradeRoutes: [],
      },
    ],
  }),

  getters: {
    ...workerGetters,
  },

  actions: {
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
