<template>
    <div class="section-label">Production</div>
    <div v-if="town" class="slots-list">
        <div v-for="(slot, key) in town.slots" :key="key" class="slot-row">
            <span class="slot-name"
                >{{ key }} <span v-if="slot.input"> ({{ slot.input }}) </span>
            </span>
            <div class="ctrls">
                <button
                    @click="store.assignWorker(townId, key, -1)"
                    :disabled="store.isAssigningWorker || slot.workers <= 0"
                >
                    -
                </button>
                <span class="w-count">{{ slot.workers }}</span>
                <button
                    @click="store.assignWorker(townId, key, 1)"
                    :disabled="store.isAssigningWorker || store.unassignedWorkers <= 0"
                >
                    +
                </button>
            </div>
        </div>
    </div>
    <p v-if="store.assignWorkerError" class="action-error" role="alert">
        {{ store.assignWorkerError }}
    </p>
</template>

<script setup>
import { computed } from 'vue'
import { useGameStore } from '@/stores/state'

const props = defineProps({
    townId: {
        type: String,
        required: true,
    },
})

const store = useGameStore()

// Kept this computed so your store connections and state changes work seamlessly
const town = computed(() => store.getTown(props.townId))
</script>

<style scoped>
.slot-row {
    display: flex;
    justify-content: space-between;
    background: var(--bg-light);
    padding: 8px 12px;
    border-radius: 6px;
    margin-bottom: 4px;
    align-items: center;
    font-size: 0.9rem;
    text-transform: capitalize;
}
.w-count {
    color: var(--accent);
    font-weight: 800;
    min-width: 15px;
    text-align: center;
}
.action-error {
    color: #f87171;
    margin-top: 8px;
}
</style>
