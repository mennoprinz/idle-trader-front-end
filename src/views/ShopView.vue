<template>
  <div class="shop-container">
    <div class="shop-grid">
      <div
        v-for="(item, index) in upgrades"
        :key="index"
        class="shop-card"
        :class="{ 'maxed': item.currentLevel >= item.maxLevel }"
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
          @click="buyUpgrade(index)"
          class="buy-btn"
          :class="{ 'max': item.currentLevel >= item.maxLevel, 'disabled': !canAfford(item.price) }"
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
</template>

<script setup>
import { ref } from 'vue';

// Your list of 20 upgrades
const upgrades = ref([
  { name: 'Reinforced Grip', icon: '⚒️', rarity: 'COMMON', statLabel: 'Power', statValue: '+1 Click', description: 'Improved tool handling for harder hits.', price: 250, currentLevel: 2, maxLevel: 5, buttonText: 'Upgrade' },
  { name: 'Clockwork Bot', icon: '⚙️', rarity: 'UNCOMMON', statLabel: 'Auto', statValue: '1.5/sec', description: 'A small automaton that clicks for you.', price: 1200, currentLevel: 0, maxLevel: 10, buttonText: 'Hire' },
  { name: 'Emerald Lens', icon: '💎', rarity: 'RARE', statLabel: 'Crit', statValue: '+5%', description: 'Spot weaknesses in ore for massive payouts.', price: 5500, currentLevel: 1, maxLevel: 5, buttonText: 'Research' },
  { name: 'Steam Piston', icon: '💨', rarity: 'COMMON', statLabel: 'Speed', statValue: '+10%', description: 'Hydraulic assistance for faster actions.', price: 800, currentLevel: 3, maxLevel: 10, buttonText: 'Install' },
  { name: 'Merchant Scales', icon: '⚖️', rarity: 'UNCOMMON', statLabel: 'Trade', statValue: '+15%', description: 'Get better prices when selling resources.', price: 3000, currentLevel: 0, maxLevel: 3, buttonText: 'Barter' },
  { name: 'Void Echo', icon: '🔮', rarity: 'RARE', statLabel: 'Offline', statValue: '+2h', description: 'Harvest energy while the game is closed.', price: 15000, currentLevel: 0, maxLevel: 5, buttonText: 'Attune' },
  { name: 'Leather Satchel', icon: '🎒', rarity: 'COMMON', statLabel: 'Cap', statValue: '+500', description: 'Carry more raw materials at once.', price: 400, currentLevel: 5, maxLevel: 5, buttonText: 'Expand' },
  { name: 'Adrenaline Box', icon: '🧪', rarity: 'UNCOMMON', statLabel: 'Burst', statValue: 'x2 Gain', description: 'Temporary massive boost to all production.', price: 4500, currentLevel: 1, maxLevel: 5, buttonText: 'Brew' },
  { name: 'Magnetic Coil', icon: '🧲', rarity: 'COMMON', statLabel: 'Range', statValue: '+2m', description: 'Pull nearby resources toward you automatically.', price: 1100, currentLevel: 2, maxLevel: 8, buttonText: 'Polarize' },
  { name: 'Ancient Almanac', icon: '📖', rarity: 'RARE', statLabel: 'XP', statValue: '+20%', description: 'Learn from the masters of the previous age.', price: 25000, currentLevel: 0, maxLevel: 1, buttonText: 'Read' },
  { name: 'Lead Apron', icon: '🛡️', rarity: 'COMMON', statLabel: 'Resist', statValue: '+10%', description: 'Protects against environmental hazards.', price: 900, currentLevel: 1, maxLevel: 5, buttonText: 'Equip' },
  { name: 'Gold Magnet', icon: '✨', rarity: 'UNCOMMON', statLabel: 'Luck', statValue: '+3%', description: 'Higher chance to find gold in common rocks.', price: 7500, currentLevel: 0, maxLevel: 10, buttonText: 'Charge' },
  { name: 'Industrial Fan', icon: '❄️', rarity: 'COMMON', statLabel: 'Heat', statValue: '-15%', description: 'Reduces machine overheating during peak use.', price: 1300, currentLevel: 2, maxLevel: 5, buttonText: 'Cool' },
  { name: 'Spyglass', icon: '🔭', rarity: 'UNCOMMON', statLabel: 'Find', statValue: '+8%', description: 'Discover rare nodes from further away.', price: 3200, currentLevel: 4, maxLevel: 10, buttonText: 'Focus' },
  { name: 'Heavy Boots', icon: '👢', rarity: 'COMMON', statLabel: 'Stab', statValue: '+5', description: 'Better footing leads to steadier work.', price: 600, currentLevel: 3, maxLevel: 5, buttonText: 'Buy' },
  { name: 'Titanium Bit', icon: '⛏️', rarity: 'RARE', statLabel: 'Yield', statValue: 'x1.5', description: 'High-grade drill bit for stubborn materials.', price: 45000, currentLevel: 0, maxLevel: 3, buttonText: 'Forge' },
  { name: 'Signal Bell', icon: '🔔', rarity: 'COMMON', statLabel: 'Comm', statValue: '+5%', description: 'Coordinate better with local workers.', price: 1500, currentLevel: 0, maxLevel: 5, buttonText: 'Hang' },
  { name: 'Midas Polish', icon: '🧈', rarity: 'RARE', statLabel: 'Value', statValue: 'x2.0', description: 'Turns everything your tools touch to gold.', price: 100000, currentLevel: 0, maxLevel: 1, buttonText: 'Coating' },
  { name: 'Spring Gears', icon: '➰', rarity: 'UNCOMMON', statLabel: 'CD', statValue: '-1s', description: 'Reduces the cooldown between manual actions.', price: 8000, currentLevel: 1, maxLevel: 10, buttonText: 'Tighten' },
  { name: 'The Singularity', icon: '🌌', rarity: 'LEGENDARY', statLabel: 'All', statValue: '∞', description: 'The final upgrade. Reality begins to collapse.', price: 1000000, currentLevel: 0, maxLevel: 1, buttonText: 'Transcend' }
]);

const userGold = ref(5000);

const buyUpgrade = (index) => {
  const item = upgrades.value[index];
  if (userGold.value >= item.price && item.currentLevel < item.maxLevel) {
    userGold.value -= item.price;
    item.currentLevel++;
    item.price = Math.floor(item.price * 1.5); // Optional: Increase price for next level
  }
};

const canAfford = (price) => userGold.value >= price;
const formatPrice = (p) => p >= 1000 ? (p / 1000).toFixed(1) + 'k' : p;
</script>

<style scoped>
/* I used the exact CSS classes you provided */
.shop-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.shop-card {
  background: #1a1f2c; /* var(--bg-panel) fallback */
  border: 1px solid #2e3440; /* var(--border) fallback */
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
  border-color: #fbbf24; /* var(--accent-gold) */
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

.gold-text { color: #fbbf24; font-weight: bold; }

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
