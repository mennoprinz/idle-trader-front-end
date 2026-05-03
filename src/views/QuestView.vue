<template>
  <div class="quest-view">
    <div class="town-tabs">
      <button
        v-for="town in towns"
        :key="town.id"
        class="town-tab-btn"
        :class="{ 'active': activeTownId === town.id }"
        @click="activeTownId = town.id"
      >
        {{ town.icon }} {{ town.name }}
      </button>
    </div>

    <div class="quest-grid">
      <div
        v-for="(quest, index) in activeQuests"
        :key="index"
        class="quest-card"
        :class="{
          'completed': quest.progress >= quest.goal && !quest.isClaimed,
          'claimed': quest.isClaimed,
          'locked': quest.isLocked
        }"
      >
        <span class="card-badge" :class="quest.rarity.toLowerCase()">
          {{ quest.rarity }}
        </span>

        <div class="item-icon">
          {{ quest.isLocked ? '🔒' : quest.icon }}
        </div>

        <div class="item-info">
          <h3 class="item-name">{{ quest.title }}</h3>
          <div class="item-stats">
            Progress: <span class="gold-text">{{ quest.progress }} / {{ quest.goal }}</span>
          </div>
        </div>

        <p class="item-desc">
          {{ quest.isLocked ? '??? Unlock requirements not met ???' : quest.description }}
        </p>

        <div class="mini-progress">
          <div
            class="fill"
            :style="{ width: Math.min((quest.progress / quest.goal) * 100, 100) + '%' }"
            :class="{ 'done': quest.progress >= quest.goal }"
          ></div>
        </div>

        <div class="reward-zone" v-if="!quest.isClaimed">
          <span class="reward-tag" v-for="r in quest.rewards" :key="r.type">
            {{ r.icon }} {{ r.amount }}
          </span>
        </div>

        <button
          @click="handleQuestAction(index)"
          class="action-btn"
          :class="{
            'ready': quest.progress >= quest.goal && !quest.isClaimed,
            'claimed': quest.isClaimed,
            'disabled': quest.isLocked
          }"
          :disabled="quest.isLocked || quest.isClaimed"
        >
          <template v-if="quest.isClaimed">
            <span>COMPLETED</span>
          </template>
          <template v-else-if="quest.progress >= quest.goal">
            <span>CLAIM REWARD</span>
            <span class="sparkle">✨</span>
          </template>
          <template v-else-if="quest.isLocked">
            <span>LOCKED</span>
          </template>
          <template v-else>
            <span>IN PROGRESS</span>
          </template>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const activeTownId = ref('town-1');

const towns = ref([
  { id: 'town-1', name: 'Iron Forge', icon: '⚒️' },
  { id: 'town-2', name: 'Steam Valley', icon: '💨' },
  { id: 'town-3', name: 'Neon City', icon: '🏙️' }
]);

const allQuests = ref({
  'town-1': [
    { title: "The Copper Rush", description: "Manual labor builds character. Click the main ore 500 times.", icon: "⛏️", rarity: 'COMMON', progress: 500, goal: 500, isClaimed: false, isLocked: false, rewards: [{ amount: '1.5k', icon: '💰' }] },
    { title: "Steam Piston", description: "Deploy automated pistons to help the local miners.", icon: "⚙️", rarity: 'UNCOMMON', progress: 2, goal: 5, isClaimed: false, isLocked: false, rewards: [{ amount: '5.0k', icon: '💰' }] },
    { title: "Deep Secrets", description: "Reach depth 50 to uncover the ancient core.", icon: "🔦", rarity: 'RARE', progress: 0, goal: 50, isClaimed: false, isLocked: true, rewards: [{ amount: '12k', icon: '💰' }] }
  ],
  'town-2': [
    { title: "Valve Turner", description: "Maintain the geothermal vents.", icon: "🔧", rarity: 'COMMON', progress: 0, goal: 10, isClaimed: false, isLocked: false, rewards: [{ amount: '2k', icon: '💰' }] }
  ],
  'town-3': []
});

const activeQuests = computed(() => allQuests.value[activeTownId.value] || []);

const handleQuestAction = (index) => {
  const quest = activeQuests.value[index];
  if (quest.progress >= quest.goal && !quest.isClaimed) {
    quest.isClaimed = true;
    console.log("Reward Claimed!");
  }
};
</script>

<style scoped>
/* CONTAINERS */
.quest-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.quest-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

/* TOWN TABS */
.town-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
  border-bottom: 1px solid #2e3440;
  padding-bottom: 15px;
}

.town-tab-btn {
  background: #1a1f2c;
  border: 1px solid #2e3440;
  color: #94a3b8;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  transition: 0.2s;
}

.town-tab-btn.active {
  background: #fbbf24;
  color: black;
  border-color: #fbbf24;
  font-weight: bold;
}

/* QUEST CARD (Styled exactly like your Shop Card) */
.quest-card {
  background: #1a1f2c;
  border: 1px solid #2e3440;
  padding: 20px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 15px;
  transition: all 0.2s ease;
}

.quest-card:hover {
  border-color: #3e4453;
  background: #161a25;
}

.quest-card.completed {
  border-color: #fbbf24;
  box-shadow: 0 0 10px rgba(251, 191, 36, 0.1);
}

.quest-card.claimed {
  opacity: 0.6;
  filter: grayscale(0.8);
}

.quest-card.locked {
  opacity: 0.5;
  background: rgba(0,0,0,0.2);
}

/* UI ELEMENTS (Exact match to shop) */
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

.card-badge.rare { color: #a855f7; border: 1px solid rgba(168, 85, 247, 0.3); }
.card-badge.uncommon { color: #3b82f6; border: 1px solid rgba(59, 130, 246, 0.3); }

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

.item-name { margin: 0; font-size: 0.9rem; color: white; }
.item-desc { font-size: 0.75rem; color: #94a3b8; margin: 5px 0; line-height: 1.4; min-height: 40px; }
.item-stats { font-size: 0.7rem; color: #64748b; }
.gold-text { color: #fbbf24; font-weight: bold; }

/* PROGRESS */
.mini-progress {
  height: 6px;
  background: #0f111a;
  border-radius: 3px;
  overflow: hidden;
}

.mini-progress .fill {
  height: 100%;
  background: #3b82f6; /* Blue for progress */
  transition: width 0.3s ease;
}

.mini-progress .fill.done {
  background: #fbbf24; /* Gold when finished */
}

/* REWARDS */
.reward-zone {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.reward-tag {
  background: rgba(251, 191, 36, 0.1);
  color: #fbbf24;
  font-size: 0.7rem;
  padding: 2px 8px;
  border-radius: 10px;
  border: 1px solid rgba(251, 191, 36, 0.2);
}

/* BUTTON (Styled like buy-btn) */
.action-btn {
  margin-top: auto;
  background: #1e232e;
  border: 1px solid #2e3440;
  color: white;
  padding: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  font-size: 0.8rem;
  cursor: pointer;
  font-weight: bold;
}

.action-btn:hover:not(:disabled) {
  background: #2e3440;
}

.action-btn.ready {
  background: #fbbf24;
  color: black;
  animation: pulse 2s infinite;
}

.action-btn.claimed {
  background: transparent;
  border-color: #22c55e;
  color: #22c55e;
}

.action-btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  border-style: dashed;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.4); }
  70% { box-shadow: 0 0 0 6px rgba(251, 191, 36, 0); }
  100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0); }
}
</style>
