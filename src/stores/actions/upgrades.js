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
  buyUpgrade(upgradeId) {
    const upgrade = UPGRADES[upgradeId]
    if (!upgrade) return

    //DIT GEEFt een error. fix deze shit
    const currentLevel = this.upgrades[upgradeId] ?? 0
    const price = Math.floor(upgrade.cost.base * upgrade.cost.multiplier ** currentLevel)

    if (currentLevel >= upgrade.maxLevel || this.gold < price) return

    this.gold -= price
    this.upgrades[upgradeId] = currentLevel + 1
  },
}
