<template>
    <div class="town-card" :class="{ locked: !town.owned }">
        <div class="town-header">
            <div class="title-group">
                <h3>{{ town.name }}</h3>
                <span class="status-badge">{{ town.owned ? 'Controlled' : 'Discovered' }}</span>
            </div>
            <div v-if="!town.owned" class="cost">Unlock: {{ town.unlockCost }}g</div>
        </div>

        <div v-if="town.owned" class="town-body">
            <TownInventory :town-id="town.id" />
            <TownProduction :town-id="town.id" />
            <TownMarketplace :town="town" />
            <TownLogistics :town="town" />
        </div>

        <div v-else class="locked-overlay">
            <button
                class="btn-purchase"
                @click="store.purchaseTown(town.id)"
                :disabled="store.gold < town.unlockCost"
            >
                Establish Trade Colony
            </button>
        </div>
    </div>
</template>

<script setup>
import { useGameStore } from '@/stores/state'
import TownInventory from './TownInventory.vue'
import TownProduction from './TownProduction.vue'
import TownMarketplace from './TownMarketplace.vue'
import TownLogistics from './TownLogistics.vue'

const props = defineProps(['town'])
const store = useGameStore()
</script>

<style scoped>
.town-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 15px;
}
.town-header {
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid var(--border);
    padding-bottom: 8px;
    margin-bottom: 12px;
}
.btn-purchase {
    background: var(--accent);
    border: none;
    padding: 10px 20px;
    font-weight: 800;
    border-radius: 6px;
    cursor: pointer;
}
.locked-overlay {
    display: flex;
    justify-content: center;
    padding: 40px 0;
}
</style>
