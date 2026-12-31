import { defineStore } from 'pinia'
import { townActions, townGetters } from './actions/town'
import { tradeActions } from './actions/tradeRoute'
import { workerActions, workerGetters } from './actions/worker'
import { tick } from './tick'
import { GAME_CONFIG } from '@/config/game'
import { upgradeGetters, upgradeActions } from './actions/upgrades'
import { advance_game, getGameState } from '@/api/game'

export const useGameStore = defineStore('state', {
    state: () => ({
        gold: 1500,
        totalWorkers: 10,
        skills: {},
        towns: {},
        upgrades: {},
        modifiers: {},
        //Logic for front-end
        isAssigningWorker: false,
        assignWorkerError: null,
    }),

    getters: {
        ...workerGetters,
        ...townGetters,
        ...upgradeGetters,
    },

    actions: {
        async loadGame() {
            try {
                const gameState = await getGameState()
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
                console.log('GameState failed to load...')
                return false
            }

            return true
        },
        async advanceGame() {
            try {
                const gameState = await advance_game()
                // TODO: create helper for updating gameState
                this.$patch({
                    gold: gameState.gold,
                    totalWorkers: gameState.totalWorkers,
                    skills: gameState.skills,
                    towns: gameState.towns,
                    upgrades: gameState.upgrades,
                    modifiers: gameState.modifiers,
                })
                console.log('Updating gameState...')
            } catch (error) {
                console.log(error)
                console.log('GameState failed to load...')
                return false
            }

            return true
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
