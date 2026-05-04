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
          <h1>{{ activeSkillData.name }} <span class="tier-tag">Mastery Tree</span></h1>
          <div class="stat-group">
            <div class="stat">Points Available: <span class="highlight">8</span></div>
            <div class="stat">Level: <span class="highlight">42</span></div>
          </div>
        </div>
        <div class="filter-bar">
          <button class="respec-btn">Reset All Branches</button>
        </div>
      </header>

      <div class="tree-container">
        <div class="tree-root">
          <div class="tech-node root unlocked">
            <div class="node-icon">{{ activeSkillData.icon }}</div>
            <div class="node-content">
              <span class="node-name">Basic {{ activeSkillData.name }}</span>
              <span class="node-status">MAXED</span>
            </div>
          </div>

          <div class="connector-v main-stem"></div>

          <div class="branch-split-label">Select Specialization Path</div>

          <div class="branch-wrapper">
            <div v-for="branch in placeholderBranches" :key="branch.name" class="path-wing">
              <div :class="['connector-v', { active: branch.status === 'choice-active' }]"></div>

              <div :class="['tech-node branch-node', branch.status]">
                <div class="node-icon">{{ branch.icon }}</div>
                <div class="node-content">
                  <span class="node-name">{{ branch.name }}</span>
                  <span class="node-desc">{{ branch.desc }}</span>
                </div>
                <div v-if="branch.status === 'choice-active'" class="active-badge">ACTIVE</div>
              </div>

              <template v-if="branch.children && branch.children.length">
                <div
                  :class="['connector-v small', { active: branch.status === 'choice-active' }]"
                ></div>
                <div class="sub-branch-row">
                  <div v-for="child in branch.children" :key="child.name" class="sub-node-wrapper">
                    <div :class="['tech-node mini-node', child.status]">
                      <div class="node-icon-mini">{{ child.icon }}</div>
                      <div class="node-content">
                        <span class="node-name-mini">{{ child.name }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const currentSkill = ref('woodcutting')

const skillList = [
  { id: 'woodcutting', name: 'Woodcutting', icon: '🪓' },
  { id: 'mining', name: 'Mining', icon: '⛏️' },
  { id: 'farming', name: 'Farming', icon: '🌾' },
  { id: 'milling', name: 'Milling', icon: '⚙️' },
  { id: 'smelting', name: 'Smelting', icon: '🔥' },
  { id: 'logistics', name: 'Logistics', icon: '📦' },
  { id: 'commerce', name: 'Commerce', icon: '💰' },
]

const activeSkillData = computed(() => {
  return skillList.find((s) => s.id === currentSkill.value) || skillList[0]
})

const placeholderBranches = [
  {
    name: 'Industrialist',
    icon: '🏭',
    status: 'choice-active',
    desc: 'Speed Focus',
    children: [
      { name: 'Turbo Saws', icon: '⚡', status: 'available' },
      { name: 'Steel Bits', icon: '💎', status: 'locked' },
    ],
  },
  {
    name: 'Conservation',
    icon: '🌿',
    status: 'available',
    desc: 'Yield Focus',
    children: [{ name: 'Eco-Logging', icon: '♻️', status: 'locked' }],
  },
  {
    name: 'Automator',
    icon: '🤖',
    status: 'locked',
    desc: 'Idle Bonus',
    children: [],
  },
  {
    name: 'Pyromancy',
    icon: '🔥',
    status: 'locked',
    desc: 'Fuel Efficiency',
    children: [],
  },
]
</script>

<style scoped>
.research-terminal {
  display: flex;
  height: 100vh;
  background: #0d1117;
  color: #c9d1d9;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  overflow: hidden;
}

/* Sidebar */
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
  letter-spacing: 2px;
  font-size: 0.7rem;
  font-weight: 800;
  color: #8b949e;
  text-transform: uppercase;
}

.skill-tab {
  display: flex;
  align-items: center;
  padding: 16px 24px;
  cursor: pointer;
  transition: all 0.2s;
  border-left: 4px solid transparent;
}
.skill-tab:hover {
  background: #1f242c;
}
.skill-tab.active {
  background: #21262d;
  border-left-color: #fbbf24;
  color: #fbbf24;
}
.skill-icon {
  margin-right: 12px;
  font-size: 1.2rem;
}
.skill-label {
  font-size: 0.9rem;
  font-weight: 500;
}

/* Main Viewport */
.tree-viewport {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background: radial-gradient(circle at 50% 0%, #1c2128 0%, #0d1117 100%);
}
.tree-header {
  padding: 30px 40px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}
.header-main h1 {
  margin: 0;
  font-size: 1.8rem;
}
.tier-tag {
  font-size: 0.8rem;
  color: #8b949e;
  font-weight: normal;
  margin-left: 10px;
}
.stat-group {
  display: flex;
  gap: 20px;
  margin-top: 8px;
}
.stat {
  font-size: 0.8rem;
  color: #8b949e;
}
.highlight {
  color: #fbbf24;
  font-weight: bold;
}

.respec-btn {
  background: transparent;
  border: 1px solid #f85149;
  color: #f85149;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.75rem;
  transition: 0.2s;
}
.respec-btn:hover {
  background: #f85149;
  color: white;
}

/* Tree Visualization */
.tree-container {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 60px 40px;
}
.tree-root {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.tech-node {
  background: #161b22;
  border: 2px solid #30363d;
  width: 180px; /* Standardized width prevents wonkiness */
  min-height: 70px;
  padding: 12px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 2;
  transition:
    transform 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}

.node-icon {
  font-size: 1.6rem;
  width: 40px;
  text-align: center;
}
.node-content {
  display: flex;
  flex-direction: column;
  text-align: left;
}
.node-name {
  font-size: 0.85rem;
  font-weight: bold;
  color: #f0f6fc;
}
.node-desc {
  font-size: 0.7rem;
  color: #8b949e;
  line-height: 1.2;
}
.node-status {
  font-size: 0.65rem;
  font-weight: bold;
  color: #3fb950;
  text-transform: uppercase;
}

/* States */
.unlocked {
  border-color: #3fb950;
}
.available {
  border-color: #fbbf24;
  cursor: pointer;
}
.available:hover {
  transform: translateY(-3px);
  border-color: #fcd34d;
}
.choice-active {
  border-color: #38bdf8;
  background: rgba(56, 189, 248, 0.05);
  box-shadow: 0 0 20px rgba(56, 189, 248, 0.15);
}
.locked {
  opacity: 0.4;
  filter: grayscale(0.5);
}

/* Connectors */
.connector-v {
  width: 2px;
  height: 40px;
  background: #30363d;
}
.connector-v.main-stem {
  height: 30px;
}
.connector-v.active {
  background: #38bdf8;
}
.connector-v.small {
  height: 20px;
}

.branch-split-label {
  font-size: 0.6rem;
  color: #8b949e;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin: 10px 0;
  background: #0d1117;
  padding: 2px 10px;
  border-radius: 10px;
  border: 1px solid #30363d;
  z-index: 3;
}

/* Branch Logic */
.branch-wrapper {
  display: flex;
  gap: 40px;
  position: relative;
  border-top: 2px solid #30363d; /* Horizontal bar */
  padding-top: 0;
}

.path-wing {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

/* Vertical lines to nodes from horizontal bar */
.path-wing::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  width: 2px;
  height: 20px;
  background: #30363d;
}

/* Sub-branching Tier 3 */
.sub-branch-row {
  display: flex;
  gap: 15px;
  position: relative;
  border-top: 1px solid #30363d;
  padding-top: 20px;
  margin-top: 0;
}

.sub-branch-row::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  width: 1px;
  height: 20px;
  background: #30363d;
}

.mini-node {
  width: 140px !important;
  min-height: 50px !important;
  padding: 8px !important;
}
.node-name-mini {
  font-size: 0.75rem;
  font-weight: 600;
}
.node-icon-mini {
  font-size: 1.1rem;
}

.active-badge {
  position: absolute;
  top: -10px;
  right: -10px;
  background: #38bdf8;
  color: #0d1117;
  font-size: 0.6rem;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 900;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}
</style>
