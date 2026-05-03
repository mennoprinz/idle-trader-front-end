<template>
  <div class="research-terminal">
    <aside class="skill-nav">
      <div class="nav-header">
        <span class="nav-title">Professions</span>
      </div>
      <div
        v-for="skill in skillList"
        :key="skill.id"
        :class="['skill-tab', { active: currentSkill === skill.id }]"
        @click="currentSkill = skill.id"
      >
        <span class="skill-icon">{{ skill.icon }}</span>
        <span class="skill-label">{{ skill.name }}</span>
      </div>
    </aside>

    <main class="tree-viewport">
      <header class="tree-header">
        <div class="header-main">
          <h1>{{ activeSkillData.name }} <span class="tier-tag">Mastery</span></h1>
          <div class="stat-group">
            <div class="stat">Points Available: <span class="highlight">3</span></div>
            <div class="stat">Level: <span class="highlight">24</span></div>
          </div>
        </div>
        <div class="filter-bar">
          <button class="respec-btn">Reset Branches</button>
        </div>
      </header>

      <div class="tree-container">
        <div class="node-row center">
          <div class="tech-node root unlocked">
            <div class="node-icon">{{ activeSkillData.icon }}</div>
            <div class="node-content">
              <span class="node-name">Basic {{ activeSkillData.name }}</span>
              <span class="node-status">MAX</span>
            </div>
          </div>
        </div>

        <div class="connector-v"></div>

        <div class="branch-split-label">Select Specialization (Level 15)</div>

        <div class="branch-wrapper">
          <div class="path-wing">
            <div class="connector-angle left"></div>

            <div class="tech-node branch-node available">
              <div class="node-icon">⚡</div>
              <div class="node-content">
                <span class="node-name">High Speed</span>
                <span class="node-cost">2 Points</span>
              </div>
            </div>

            <div class="connector-v active"></div>

            <div class="tech-node branch-node locked">
              <div class="node-icon">🤖</div>
              <div class="node-content">
                <span class="node-name">Automation</span>
                <span class="node-status">Locked</span>
              </div>
            </div>
          </div>

          <div class="path-wing">
            <div class="connector-angle right"></div>

            <div class="tech-node branch-node choice-active">
              <div class="node-icon">💎</div>
              <div class="node-content">
                <span class="node-name">Rare Finds</span>
                <span class="node-status">Rank 1/3</span>
              </div>
              <div class="active-badge">ACTIVE</div>
            </div>

            <div class="connector-v active"></div>

            <div class="tech-node branch-node available">
              <div class="node-icon">✨</div>
              <div class="node-content">
                <span class="node-name">Purity Focus</span>
                <span class="node-cost">1 Point</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const currentSkill = ref('woodcutting');

const skillList = [
  { id: 'woodcutting', name: 'Woodcutting', icon: '🪓' },
  { id: 'mining', name: 'Mining', icon: '⛏️' },
  { id: 'farming', name: 'Farming', icon: '🌾' },
  { id: 'milling', name: 'Milling', icon: '⚙️' },
  { id: 'smelting', name: 'Smelting', icon: '🔥' },
  { id: 'logistics', name: 'Logistics', icon: '📦' },
  { id: 'commerce', name: 'Commerce', icon: '💰' },
];

const activeSkillData = computed(() => {
  return skillList.find(s => s.id === currentSkill.value);
});
</script>

<style scoped>
/* Layout & Variables
*/
.research-terminal {
  display: flex;
  height: 100vh;
  background: #0d1117;
  color: #c9d1d9;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
  overflow: hidden;
}

/* Sidebar Navigation
*/
.skill-nav {
  width: 240px;
  background: #161b22;
  border-right: 1px solid #30363d;
  display: flex;
  flex-direction: column;
}

.nav-header {
  padding: 24px;
  border-bottom: 1px solid #30363d;
}

.nav-title {
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.7rem;
  font-weight: 800;
  color: #8b949e;
}

.skill-tab {
  display: flex;
  align-items: center;
  padding: 16px 24px;
  cursor: pointer;
  transition: all 0.2s;
  border-left: 4px solid transparent;
}

.skill-tab:hover { background: #1f242c; }
.skill-tab.active {
  background: #21262d;
  border-left-color: #fbbf24;
}

.skill-icon { margin-right: 12px; font-size: 1.2rem; }
.skill-label { font-size: 0.9rem; font-weight: 500; }
.skill-tab.active .skill-label { color: #fbbf24; }

/* Main Viewport
*/
.tree-viewport {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background: radial-gradient(circle at center, #161b22 0%, #0d1117 100%);
}

.tree-header {
  padding: 30px 40px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.header-main h1 { margin: 0; font-size: 1.8rem; }
.tier-tag { font-size: 0.8rem; color: #8b949e; font-weight: normal; margin-left: 10px; }

.stat-group { display: flex; gap: 20px; margin-top: 8px; }
.stat { font-size: 0.8rem; color: #8b949e; }
.highlight { color: #fbbf24; font-weight: bold; }

.respec-btn {
  background: transparent;
  border: 1px solid #f85149;
  color: #f85149;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.75rem;
}

.respec-btn:hover { background: #f85149; color: white; }

/* Tree Visualization
*/
.tree-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
}

.node-row { display: flex; justify-content: center; width: 100%; }

.tech-node {
  background: #161b22;
  border: 2px solid #30363d;
  width: 180px;
  padding: 12px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 2;
}

.node-icon {
  width: 44px;
  height: 44px;
  background: #0d1117;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.node-content { display: flex; flex-direction: column; }
.node-name { font-size: 0.85rem; font-weight: bold; color: #f0f6fc; }
.node-status { font-size: 0.7rem; color: #3fb950; font-weight: bold; }
.node-cost { font-size: 0.7rem; color: #fbbf24; }

/* Node States */
.unlocked { border-color: #3fb950; }
.available { border-color: #fbbf24; cursor: pointer; }
.available:hover { transform: translateY(-2px); }
.choice-active { border-color: #38bdf8; background: rgba(56, 189, 248, 0.05); }
.locked { opacity: 0.4; }

.active-badge {
  position: absolute;
  top: -10px;
  right: -10px;
  background: #38bdf8;
  color: #000;
  font-size: 0.6rem;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 800;
}

/* Connectors */
.connector-v {
  width: 2px;
  height: 40px;
  background: #30363d;
}
.connector-v.active { background: #38bdf8; }

.branch-split-label {
  font-size: 0.65rem;
  color: #8b949e;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin: 10px 0;
}

.branch-wrapper {
  display: flex;
  gap: 60px;
  position: relative;
}

.path-wing {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.connector-angle {
  position: absolute;
  top: -20px;
  width: calc(50% + 32px);
  height: 20px;
  border-top: 2px solid #30363d;
}

.connector-angle.left {
  right: 50%;
  border-left: 2px solid #30363d;
  border-top-left-radius: 12px;
}

.connector-angle.right {
  left: 50%;
  border-right: 2px solid #30363d;
  border-top-right-radius: 12px;
}

/* Styling the active choice path line */
.choice-active ~ .connector-v { background: #38bdf8; }
</style>
