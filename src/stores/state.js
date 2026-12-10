import { defineStore } from 'pinia'
import { townActions, townGetters } from './actions/town'
import { tradeActions } from './actions/tradeRoute'
import { workerActions, workerGetters } from './actions/worker'
import { tick } from './tick'
import { GAME_CONFIG } from '@/config/game'
import { upgradeGetters, upgradeActions } from './actions/upgrades'
import { getGameState } from '@/api/game'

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
        towns: {
            oakhaven: {
                owned: true,
                inventory: {
                    wood: { amount: GAME_CONFIG.TOWNS.INITIAL_INVENTORY_AMOUNT },
                    grain: { amount: GAME_CONFIG.TOWNS.INITIAL_INVENTORY_AMOUNT },
                    flour: { amount: GAME_CONFIG.TOWNS.INITIAL_INVENTORY_AMOUNT },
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
        upgrades: {},
        modifiers: {},
    }),

    getters: {
        ...workerGetters,
        ...townGetters,
        ...upgradeGetters,
    },

    actions: {
        async loadGame() {
            try {
                const gameState = getGameState()
                console.log(gameState)
            } catch (error) {
                console.log(error)
                console.log('GameState failed to load...')
                return false
            } finally {
                console.log('GameState has been set up')
                return true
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
        ...townActions,
        ...upgradeActions,
        tick,
    },
})
