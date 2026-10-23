import { UPGRADES } from '@/data/upgrades'

export const upgradeGetters = {
  getUpgrades: () => {
    return UPGRADES
  },
  getUpgradeLevels() {
    return this.upgrades
  },
}

export const upgradeActions = {
  calculateModifiers() {
    const upgrades = this.upgrades
    const modifiers = {}
    for (const [upgradeId, level] of Object.entries(upgrades)) {
      const upgrade = UPGRADES[upgradeId]
      const { type, target, valuePerLevel } = upgrade.effect

      modifiers[type] ??= {}
      modifiers[type][target] ??= 0
      modifiers[type][target] += valuePerLevel * level
    }

    this.modifiers = modifiers
  },

  buyUpgrade(upgradeId) {
    const upgrade = UPGRADES[upgradeId]
    if (!upgrade) return

    const currentLevel = this.upgrades[upgradeId] ?? 0
    const price = Math.floor(upgrade.cost.base * upgrade.cost.multiplier ** currentLevel)

    if (currentLevel >= upgrade.maxLevel || this.gold < price) return

    this.gold -= price
    this.upgrades[upgradeId] = currentLevel + 1

    //Update modifiers
    this.calculateModifiers()
  },
}
