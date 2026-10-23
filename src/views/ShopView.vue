<template>
  <div class="shop-container">
    <div v-for="(group, categoryKey) in groupedUpgrades" :key="categoryKey" class="shop-section">
      <h2 class="section-title">{{ categoryTitles[categoryKey] }}</h2>

      <div class="shop-grid">
        <div
          v-for="item in group"
          :key="item.name"
          class="shop-card"
          :class="{ maxed: item.currentLevel >= item.maxLevel }"
        >
          <span class="card-badge" :class="item.rarity.toLowerCase()">
            {{ item.rarity }}
          </span>

          <div class="item-icon">{{ item.display.icon }}</div>

          <div class="item-info">
            <h3 class="item-name">{{ item.display.name }}</h3>
            <div class="item-stats">
              Level: <span class="gold-text">{{ item.currentLevel }} / {{ item.maxLevel }}</span>
            </div>
          </div>

          <p class="item-desc">{{ item.display.description }}</p>

          <div class="upgrade-bonuses">
            <div class="bonus-row">
              <span>Effect</span>
              <span class="bonus-value">{{ formatEffectType(item.effect.type) }}</span>
            </div>
            <div class="bonus-row">
              <span>Current bonus</span>
              <span class="bonus-value">{{ formatBonus(item, item.currentLevel) }}</span>
            </div>
            <div class="bonus-row next-bonus">
              <span>Next level adds</span>
              <span class="bonus-value">
                {{ item.currentLevel >= item.maxLevel ? 'MAXED' : formatBonus(item, 1) }}
              </span>
            </div>
          </div>

          <div class="mini-progress">
            <div
              class="fill"
              :style="{ width: ((item.currentLevel ?? 0) / item.maxLevel) * 100 + '%' }"
            ></div>
          </div>

          <button
            @click="buyUpgrade(item)"
            class="buy-btn"
            :class="{
              max: (item.currentLevel ?? 0) >= item.maxLevel,
              disabled: !canAfford(getPrice(item)),
            }"
            :disabled="(item.currentLevel ?? 0) >= item.maxLevel"
          >
            <template v-if="(item.currentLevel ?? 0) < item.maxLevel">
              <span>{{ item.display.actionText }}</span>
              <span class="price">{{ formatPrice(getPrice(item)) }}G</span>
            </template>
            <template v-else>
              <span>MAXED OUT</span>
            </template>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '@/stores/state'
import { computed } from 'vue'

const store = useGameStore()

const upgrades = computed(() => {
  return store.getUpgrades
})

// Section Display Titles mapping
const categoryTitles = {
  tools: '⚒️ Production Upgrades',
  town: '🏘️ Town & Infrastructure',
  mystic: '🔮 Mystic & Exploration',
}

// Computed property to sort items by category
const groupedUpgrades = computed(() => {
  const groups = { tools: [], town: [], mystic: [] }
  Object.entries(upgrades.value).forEach(([id, upgrade]) => {
    if (groups[upgrade.category]) {
      groups[upgrade.category].push({
        id,
        ...upgrade,
        currentLevel: store.upgrades[id] ?? 0,
      })
    }
  })
  return groups
})

// Refactored to take the object directly instead of index
const buyUpgrade = (item) => {
  store.buyUpgrade(item.id)
}
//

const getPrice = (item) =>
  Math.floor(item.cost.base * item.cost.multiplier ** (item.currentLevel ?? 0))
const canAfford = (price) => store.gold >= price
const formatPrice = (p) => (p >= 1000 ? (p / 1000).toFixed(1) + 'k' : p)

const formatBonus = (item, level) => Number((item.effect.valuePerLevel * level).toFixed(2))
const formatEffectType = (type) => type.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toUpperCase()
</script>

<style scoped>
.shop-container {
  padding: 20px;
}

/* Style for individual categories layout */
.shop-section {
  margin-bottom: 45px;
}

.section-title {
  font-family: sans-serif;
  font-size: 1.3rem;
  color: #fbbf24;
  border-bottom: 2px solid #2e3440;
  padding-bottom: 8px;
  margin-bottom: 20px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.shop-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.shop-card {
  background: #1a1f2c;
  border: 1px solid #2e3440;
  padding: 20px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 15px;
  transition: all 0.2s ease;
}

.shop-card:hover {
  border-color: #3e4453;
  background: #161a25;
}

.shop-card.maxed {
  border-color: #fbbf24;
  background: rgba(251, 191, 36, 0.02);
}

.card-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 0.6rem;
  background: #1e232e;
  padding: 2px 6px;
  border-radius: 4px;
  color: #94a3b8;
  font-weight: bold;
}

.card-badge.rare {
  color: #a855f7;
  border: 1px solid rgba(168, 85, 247, 0.3);
}

.card-badge.legendary {
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.item-icon {
  font-size: 2rem;
  background: #0f111a;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

.item-name {
  margin: 0;
  font-size: 0.9rem;
  color: white;
}

.item-desc {
  font-size: 0.75rem;
  color: #94a3b8;
  margin: 5px 0 15px 0;
  line-height: 1.4;
}

.upgrade-bonuses {
  display: grid;
  gap: 6px;
  padding: 9px 10px;
  background: #0f111a;
  border-radius: 4px;
  font-size: 0.7rem;
}

.bonus-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: #94a3b8;
}

.bonus-value {
  color: #e2e8f0;
  text-align: right;
}

.next-bonus .bonus-value {
  color: #fbbf24;
}

.item-stats {
  font-size: 0.7rem;
  color: #64748b;
}

.gold-text {
  color: #fbbf24;
  font-weight: bold;
}

.mini-progress {
  height: 4px;
  background: #0f111a;
  margin-top: 6px;
  border-radius: 2px;
  overflow: hidden;
}

.mini-progress .fill {
  height: 100%;
  background: #fbbf24;
}

.buy-btn {
  margin-top: auto;
  background: #1e232e;
  border: 1px solid #2e3440;
  color: white;
  padding: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  cursor: pointer;
  font-weight: bold;
}

.buy-btn:hover:not(:disabled) {
  background: #fbbf24;
  color: black;
}

.buy-btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  border-style: dashed;
}

.buy-btn.max {
  background: transparent;
  border-color: #fbbf24;
  color: #fbbf24;
  justify-content: center;
}

.price {
  font-family: monospace;
}
</style>
