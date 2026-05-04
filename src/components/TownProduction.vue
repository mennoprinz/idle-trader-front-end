<template>
  <div class="section-label">Production</div>
  <div class="slots-list">
    <div v-for="(slot, key) in slots" :key="key" class="slot-row">
      <span class="slot-name">{{ key }}</span>
      <div class="ctrls">
        <button @click="store.assignWorker(townId, key, -1)">-</button>
        <span class="w-count">{{ slot.workers }}</span>
        <button
          @click="store.assignWorker(townId, key, 1)"
          :disabled="store.unassignedWorkers <= 0"
        >
          +
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '@/stores/state'

const store = useGameStore()
defineProps(['townId', 'slots'])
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
</style>
