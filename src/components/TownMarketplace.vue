<template>
  <div class="section-label">Local Marketplace</div>
  <div class="market-panel">
    <div class="market-header">
      <span>Market Workers</span>
      <div class="ctrls">
        <button @click="store.assignMarketWorker(town.id, -1)">-</button>
        <span class="w-count">{{ town.market.workers }}</span>
        <button
          @click="store.assignMarketWorker(town.id, 1)"
          :disabled="store.unassignedWorkers <= 0"
        >
          +
        </button>
      </div>
    </div>
    <div class="p-track">
      <div class="p-fill market" :style="{ width: town.market.progress + '%' }"></div>
    </div>

    <div class="threshold-settings">
      <div v-for="(val, resource) in town.inventory" :key="resource" class="t-row">
        <input
          type="checkbox"
          :checked="town.market.active[resource]"
          @change="store.toggleMarketResource(town.id, resource)"
        />

        <span class="t-name">{{ resource }}</span>

        <div class="t-input-wrap">
          <span>Sell ></span>
          <input
            type="number"
            :value="town.market.thresholds[resource]"
            @input="(e) => store.updateMarketThreshold(town.id, resource, Number(e.target.value))"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '@/stores/state'

defineProps(['town'])
const store = useGameStore()
</script>

<style scoped>
.market-panel {
  background: var(--bg-light);
  padding: 10px;
  border-radius: 6px;
}
.market-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  font-weight: bold;
  margin-bottom: 8px;
}
.p-fill.market {
  background: var(--success);
}
.threshold-settings {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.t-row {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-dark);
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.7rem;
}
.t-name {
  flex: 1;
  text-transform: capitalize;
}
.t-input-wrap {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--text-muted);
}
.t-input-wrap input {
  background: var(--bg-light);
  border: 1px solid var(--border);
  color: white;
  width: 45px;
  padding: 2px;
  border-radius: 3px;
  font-size: 0.7rem;
}
</style>
