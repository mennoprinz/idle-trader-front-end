<template>
    <div class="section-label">Trade Logistics</div>
    <div class="logistics-panel">
        <div class="setup-grid">
            <select v-model="config.destId" class="input-dark">
                <option value="" disabled>Destination</option>
                <option v-for="town in availableTowns" :key="town.id" :value="town.id">
                    {{ town.name }}
                </option>
            </select>

            <select v-model="config.resource" class="input-dark">
                <option value="" disabled selected>Select a Resource</option>
                <option
                    v-for="resource in availableResources"
                    :key="resource.name"
                    :value="resource.name"
                >
                    {{ resource.name }}
                </option>
            </select>

            <button
                class="btn btn-primary btn-launch"
                @click="handleTrade"
                :disabled="!canStartTrade"
            >
                Launch Caravan
            </button>
        </div>

        <div class="active-caravans">
            <div
                v-for="route in town.tradeRoutes"
                :key="route.id"
                class="caravan-card"
                :class="{ 'is-cancelling': route.isCancelling }"
            >
                <div class="caravan-header">
                    <span>🚚 {{ route.resource }} to {{ route.destId }}</span>
                    <button
                        v-if="!route.isCancelling"
                        class="btn btn-outline-danger"
                        @click="store.cancelTradeRoute(town.id, route.id)"
                    >
                        Cancel
                    </button>
                </div>

                <div class="p-track">
                    <div
                        class="p-fill"
                        :class="[route.status, { 'is-cancelling': route.isCancelling }]"
                        :style="{ width: route.progress + '%' }"
                    ></div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useGameStore } from '@/stores/state'

const props = defineProps(['town'])
const store = useGameStore()

const config = reactive({ destId: '', resource: '' })

const availableTowns = computed(() => {
    return store.townList.filter((t) => t.id !== props.town.id && t.owned)
})

const availableResources = computed(() => {
    return Object.entries(props.town.inventory).map(([name]) => ({ name }))
})

const canStartTrade = computed(() => {
    return !!config.destId && !!config.resource && store.unassignedWorkers > 0
})

const handleTrade = () => {
    const result = store.createTradeRoute(props.town.id, config.destId, config.resource)
    if (result.success) {
        config.destId = ''
        config.resource = ''
    } else {
        alert(result.message)
    }
}
</script>

<style scoped>
/* Container Layout */
.logistics-panel {
    background: var(--bg-light);
    padding: 10px;
    border-radius: 6px;
}

/* Grid logic specific to this panel */
.setup-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
}

.btn-launch {
    grid-column: span 2;
    margin-top: 4px;
}

/* List Layout */
.active-caravans {
    margin-top: 10px;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

/* Specific Caravan Styling */
.caravan-card {
    background: var(--bg-dark);
    padding: 6px 10px;
    border-radius: 6px;
    border: 1px solid var(--border);
}

.caravan-card.is-cancelling {
    border-color: var(--danger);
}

.caravan-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.75rem;
    margin-bottom: 4px;
}
</style>
