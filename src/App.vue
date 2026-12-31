<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useGameStore } from './stores/state'

const store = useGameStore()

const getXpPercent = (skill) => {
    if (!skill) return 0
    const xpToLevel = Math.floor(100 * Math.pow(1.15, skill.level - 1))
    return Math.min((skill.xp / xpToLevel) * 100, 100)
}

const checkHealth = async () => {
    const response = await fetch('/api/health')
    const data = await response.json()
    if (data.status !== 'ok') console.log('health check did not return OK')
}

let healthInterval
let tickInterval

onMounted(async () => {
    healthInterval = window.setInterval(checkHealth, 10000)

    const loaded = await store.loadGame()

    if (loaded) {
        tickInterval = window.setInterval(() => {
            store.advanceGame()
        }, 10000)
    }
})

onUnmounted(() => {
    window.clearInterval(healthInterval)
    window.clearInterval(tickInterval)
})
</script>

<template>
    <div class="app-layout">
        <aside class="sidebar">
            <div class="brand">
                <h2>G.E. TYCOON</h2>
                <div class="version">Alpha v0.1.2</div>
            </div>
            <div class="nav-scroll">
                <nav class="nav-group">
                    <div class="nav-label">Empire</div>
                    <router-link to="/" class="nav-link">🗺️ World View</router-link>
                    <router-link to="/shop" class="nav-link">⚖️ Global Shop</router-link>
                    <router-link to="/quests" class="nav-link">📜 Quests</router-link>
                    <router-link to="/skill-tree" class="nav-link">🌲 Skil tree</router-link>
                    <router-link to="/network" class="nav-link">🌲 Network</router-link>
                </nav>
                <nav
                    class="nav-group"
                    v-for="cat in ['Extraction', 'Refinement', 'Commercial']"
                    :key="cat"
                >
                    <div class="nav-label">{{ cat }}</div>
                    <div v-for="sKey in getSkillsByCat(cat)" :key="sKey" class="skill-item">
                        <div class="skill-meta">
                            <span class="name">{{ sKey }}</span>
                            <span class="lvl">Lv.{{ store.skills[sKey]?.level }}</span>
                        </div>
                        <div class="progress-track">
                            <div
                                class="progress-fill"
                                :style="{ width: getXpPercent(store.skills[sKey]) + '%' }"
                            ></div>
                        </div>
                    </div>
                </nav>
            </div>
        </aside>

        <main class="main-content">
            <header class="top-hud">
                <div class="hud-item gold">💰 {{ store.gold?.toLocaleString() }}g</div>
                <div class="hud-item">
                    👷 {{ store.unassignedWorkers }} / {{ store.totalWorkers }}
                </div>
            </header>
            <div class="viewport">
                <router-view />
            </div>
        </main>
    </div>
</template>

<script>
export default {
    methods: {
        getSkillsByCat(cat) {
            const map = {
                Extraction: ['woodcutting', 'mining', 'farming'],
                Refinement: ['milling', 'smelting', 'carpentry', 'masonry', 'weaving'],
                Commercial: ['logistics', 'commerce', 'merchanting'],
            }
            return map[cat]
        },
    },
}
</script>

<style>
:root {
    --bg-dark: #07090e;
    --bg-panel: #11141d;
    --accent-gold: #fbbf24;
    --border: #262a35;
}
body {
    margin: 0;
    background: var(--bg-dark);
    color: #f1f5f9;
    font-family: sans-serif;
    overflow: hidden;
}
.app-layout {
    display: flex;
    height: 100vh;
    width: 100vw;
}
.sidebar {
    width: 240px;
    background: var(--bg-panel);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
}
.brand {
    padding: 20px;
    border-bottom: 1px solid var(--border);
}
.brand h2 {
    margin: 0;
    color: var(--accent-gold);
    font-size: 1.1rem;
}
.nav-scroll {
    flex: 1;
    overflow-y: auto;
    padding: 10px 0;
}
.nav-group {
    margin-bottom: 20px;
}
.nav-label {
    padding: 0 20px;
    font-size: 0.6rem;
    color: #64748b;
    text-transform: uppercase;
    margin-bottom: 8px;
}
.nav-link {
    display: block;
    padding: 10px 20px;
    color: white;
    text-decoration: none;
    border-left: 3px solid transparent;
}
.nav-link.router-link-active {
    background: rgba(251, 191, 36, 0.05);
    border-left-color: var(--accent-gold);
    color: var(--accent-gold);
}
.skill-item {
    padding: 5px 20px;
}
.skill-meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.7rem;
    text-transform: capitalize;
}
.lvl {
    color: var(--accent-gold);
}
.progress-track {
    height: 3px;
    background: #1e232e;
    margin-top: 4px;
}
.progress-fill {
    height: 100%;
    background: var(--accent-gold);
    transition: width 0.3s;
}
.main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
}
.top-hud {
    height: 60px;
    background: var(--bg-panel);
    display: flex;
    align-items: center;
    padding: 0 30px;
    gap: 30px;
    border-bottom: 1px solid var(--border);
}
.viewport {
    flex: 1;
    padding: 20px;
    overflow-y: auto;
}
</style>
