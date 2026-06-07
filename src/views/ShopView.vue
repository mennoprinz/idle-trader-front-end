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

          <div class="item-icon">{{ item.icon }}</div>

          <div class="item-info">
            <h3 class="item-name">{{ item.name }}</h3>
            <div class="item-stats">
              {{ item.statLabel }}: <span class="gold-text">{{ item.statValue }}</span>
            </div>
          </div>

          <p class="item-desc">{{ item.description }}</p>

          <div class="mini-progress">
            <div
              class="fill"
              :style="{ width: (item.currentLevel / item.maxLevel) * 100 + '%' }"
            ></div>
          </div>

          <button
            @click="buyUpgrade(item)"
            class="buy-btn"
            :class="{ max: item.currentLevel >= item.maxLevel, disabled: !canAfford(item.price) }"
            :disabled="item.currentLevel >= item.maxLevel"
          >
            <template v-if="item.currentLevel < item.maxLevel">
              <span>{{ item.buttonText }}</span>
              <span class="price">{{ formatPrice(item.price) }}G</span>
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
import { ref, computed } from 'vue'

// Section Display Titles mapping
const categoryTitles = {
  tools: '⚒️ Production Upgrades',
  town: '🏘️ Town & Infrastructure',
  mystic: '🔮 Mystic & Exploration',
}

const upgrades = ref([
  // ── Production Upgrades (tools) ──
  {
    id: 'sharpAxes',
    name: 'Sharp Axes',
    category: 'tools',
    icon: '🪓',
    rarity: 'COMMON',
    statLabel: 'Yield',
    statValue: '+1 Wood',
    description: 'Well-maintained axes yield more wood per worker swing.',
    price: 150,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Sharpen',
    effect: { type: 'gatheringBonus', params: { resource: 'wood' }, perLevel: 1 },
  },
  {
    id: 'waterWheel',
    name: 'Water Wheel',
    category: 'tools',
    icon: '💧',
    rarity: 'COMMON',
    statLabel: 'Save',
    statValue: '-1 Grain',
    description: 'Flowing water powers the mill more efficiently.',
    price: 300,
    currentLevel: 0,
    maxLevel: 3,
    buttonText: 'Install',
    effect: { type: 'inputReduction', params: { slot: 'gristmill' }, perLevel: 1 },
  },
  {
    id: 'ironPickaxes',
    name: 'Iron Pickaxes',
    category: 'tools',
    icon: '⛏️',
    rarity: 'COMMON',
    statLabel: 'Yield',
    statValue: '+1 Ore',
    description: 'Stronger picks unearth more ore with each swing.',
    price: 400,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Forge',
    effect: { type: 'gatheringBonus', params: { resource: 'ore' }, perLevel: 1 },
  },
  {
    id: 'hydraulicPress',
    name: 'Hydraulic Press',
    category: 'tools',
    icon: '💨',
    rarity: 'UNCOMMON',
    statLabel: 'Craft',
    statValue: '+10%',
    description: 'Pressurized machinery boosts all crafting output.',
    price: 1500,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Install',
    effect: { type: 'craftingMultiplier', perLevel: 0.1 },
  },
  {
    id: 'assemblyLine',
    name: 'Assembly Line',
    category: 'tools',
    icon: '⚙️',
    rarity: 'UNCOMMON',
    statLabel: 'Gather',
    statValue: '+10%',
    description: 'Streamlined workflows increase all gathering output.',
    price: 2500,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Build',
    effect: { type: 'gatheringMultiplier', perLevel: 0.1 },
  },
  {
    id: 'blastFurnace',
    name: 'Blast Furnace',
    category: 'tools',
    icon: '🔥',
    rarity: 'RARE',
    statLabel: 'Save',
    statValue: '-1 Ore',
    description: 'Extreme heat makes smelting more efficient.',
    price: 5000,
    currentLevel: 0,
    maxLevel: 3,
    buttonText: 'Upgrade',
    effect: { type: 'inputReduction', params: { slot: 'bloomery' }, perLevel: 1 },
  },
  {
    id: 'precisionTools',
    name: 'Precision Tools',
    category: 'tools',
    icon: '🔧',
    rarity: 'RARE',
    statLabel: 'Save',
    statValue: '-1 Input',
    description: 'Fine-crafted tools reduce waste in advanced crafting.',
    price: 15000,
    currentLevel: 0,
    maxLevel: 3,
    buttonText: 'Equip',
    effect: { type: 'inputReduction', params: { slot: 'smithy' }, perLevel: 1 },
  },

  // ── Town & Infrastructure (town) ──
  {
    id: 'reinforcedCart',
    name: 'Reinforced Cart',
    category: 'town',
    icon: '🛒',
    rarity: 'COMMON',
    statLabel: 'Cap',
    statValue: '+3',
    description: 'Sturdier carts carry more goods between towns.',
    price: 200,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Build',
    effect: { type: 'tradeCapacityBonus', perLevel: 3 },
  },
  {
    id: 'merchantScales',
    name: 'Merchant Scales',
    category: 'town',
    icon: '⚖️',
    rarity: 'UNCOMMON',
    statLabel: 'Price',
    statValue: '+10%',
    description: 'Fairer scales fetch better prices at market.',
    price: 800,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Barter',
    effect: { type: 'marketPriceMultiplier', perLevel: 0.1 },
  },
  {
    id: 'expandedWarehouse',
    name: 'Expanded Warehouse',
    category: 'town',
    icon: '🏗️',
    rarity: 'COMMON',
    statLabel: 'Cap',
    statValue: '+50',
    description: 'More space means less waste from overflowing storage.',
    price: 500,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Expand',
    effect: { type: 'storageBonus', perLevel: 50 },
  },
  {
    id: 'cobblestoneRoads',
    name: 'Cobblestone Roads',
    category: 'town',
    icon: '🛤️',
    rarity: 'COMMON',
    statLabel: 'Speed',
    statValue: '+2/tick',
    description: 'Paved roads speed up trade between settlements.',
    price: 600,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Pave',
    effect: { type: 'tradeSpeedBonus', perLevel: 2 },
  },
  {
    id: 'marketSquare',
    name: 'Market Square',
    category: 'town',
    icon: '🏪',
    rarity: 'UNCOMMON',
    statLabel: 'Sell',
    statValue: '+3/worker',
    description: 'A bustling market square moves more goods per cycle.',
    price: 2000,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Build',
    effect: { type: 'marketSellCapacity', perLevel: 3 },
  },
  {
    id: 'townCharter',
    name: 'Town Charter',
    category: 'town',
    icon: '📜',
    rarity: 'RARE',
    statLabel: 'Cost',
    statValue: '-12%',
    description: 'Official charters reduce the cost of expansion.',
    price: 6000,
    currentLevel: 0,
    maxLevel: 3,
    buttonText: 'Sign',
    effect: { type: 'townCostDiscount', perLevel: 0.12 },
  },
  {
    id: 'guildHall',
    name: 'Guild Hall',
    category: 'town',
    icon: '🏛️',
    rarity: 'RARE',
    statLabel: 'Workers',
    statValue: '+2',
    description: 'A guild hall attracts skilled workers to your cause.',
    price: 12000,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Found',
    effect: { type: 'workerBonus', perLevel: 2 },
  },

  // ── Mystic & Exploration (mystic) ──
  {
    id: 'ancientScrolls',
    name: 'Ancient Scrolls',
    category: 'mystic',
    icon: '📖',
    rarity: 'COMMON',
    statLabel: 'XP',
    statValue: '+10%',
    description: 'Forgotten knowledge speeds up all learning.',
    price: 400,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Study',
    effect: { type: 'xpMultiplier', perLevel: 0.1 },
  },
  {
    id: 'luckyCharm',
    name: 'Lucky Charm',
    category: 'mystic',
    icon: '🍀',
    rarity: 'UNCOMMON',
    statLabel: 'Proc',
    statValue: '+4%',
    description: 'A charm that sometimes doubles gathered resources.',
    price: 1500,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Enchant',
    effect: { type: 'doubleGatherChance', perLevel: 0.04 },
  },
  {
    id: 'observantEye',
    name: 'Observant Eye',
    category: 'mystic',
    icon: '👁️',
    rarity: 'UNCOMMON',
    statLabel: 'Trade',
    statValue: '+10%',
    description: 'Keen observation improves market timing.',
    price: 3000,
    currentLevel: 0,
    maxLevel: 5,
    buttonText: 'Focus',
    effect: { type: 'commerceProgressBonus', perLevel: 0.1 },
  },
  {
    id: 'apprenticeContract',
    name: 'Apprentice Contract',
    category: 'mystic',
    icon: '📝',
    rarity: 'RARE',
    statLabel: 'XP Need',
    statValue: '-8%',
    description: 'Apprentices lighten the XP load for veterans.',
    price: 8000,
    currentLevel: 0,
    maxLevel: 3,
    buttonText: 'Train',
    effect: { type: 'xpRequirementReduction', perLevel: 0.08 },
  },
  {
    id: 'timeCrystal',
    name: 'Time Crystal',
    category: 'mystic',
    icon: '⏳',
    rarity: 'RARE',
    statLabel: 'Proc',
    statValue: '+5%',
    description: 'Crystallized time yields bonus production cycles.',
    price: 20000,
    currentLevel: 0,
    maxLevel: 3,
    buttonText: 'Activate',
    effect: { type: 'bonusProductionChance', perLevel: 0.05 },
  },
  {
    id: 'singularity',
    name: 'The Singularity',
    category: 'mystic',
    icon: '🌌',
    rarity: 'LEGENDARY',
    statLabel: 'All',
    statValue: 'x3',
    description: 'The final upgrade. Reality begins to collapse.',
    price: 1000000,
    currentLevel: 0,
    maxLevel: 1,
    buttonText: 'Transcend',
    effect: { type: 'allOutputMultiplier', perLevel: 3 },
  },
])

const userGold = ref(1500)

// Computed property to sort items by category
const groupedUpgrades = computed(() => {
  const groups = { tools: [], town: [], mystic: [] }
  upgrades.value.forEach((item) => {
    if (groups[item.category]) {
      groups[item.category].push(item)
    }
  })
  return groups
})

// Refactored to take the object directly instead of index
const buyUpgrade = (item) => {
  if (userGold.value >= item.price && item.currentLevel < item.maxLevel) {
    userGold.value -= item.price
    item.currentLevel++
    item.price = Math.floor(item.price * 1.5)
  }
}

const canAfford = (price) => userGold.value >= price
const formatPrice = (p) => (p >= 1000 ? (p / 1000).toFixed(1) + 'k' : p)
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
