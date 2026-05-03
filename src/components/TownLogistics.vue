<template>
  <div class="section-label">Trade Logistics</div>
  <div class="logistics-panel">
    <div class="setup-grid">
      <select v-model="config.destId">
        <option value="" disabled>Destination</option>
        <option v-for="town in availableTowns" :key="town.id" :value="town.id">
          {{ town.name }}
        </option>
      </select>
      <select v-model="config.resource" class="resource-selector">
        <option value="" disabled selected>Select a Resource</option>

        <option v-for="resource in availableResources" :key="resource.name" :value="resource.name">
          {{ resource.name }}
        </option>
      </select>
      <button
        class="btn-launch"
        @click="handleLaunch"
        :disabled="!config.destId || !config.resource || store.unassignedWorkers <= 0"
      >
        Launch Caravan
      </button>
    </div>

    <div class="active-caravans">
      <div
        v-for="route in town.tradeRoutes"
        :key="route.id"
        class="caravan-card"
        :class="{ cancelling: route.isCancelling }"
      >
        <div class="caravan-header">
          <span>🚚 {{ route.resource }} to {{ route.destId }}</span>
          <button
            v-if="!route.isCancelling"
            class="btn-cancel"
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

const availableTowns = computed(() => {
  return store.towns.filter((t) => t.id !== props.town.id && t.owned)
})

const availableResources = computed(() => {
  return Object.entries(props.town.inventory).map(([name, amount]) => ({ name, amount }))
})

// Local state for the launch inputs
const config = reactive({ destId: '', resource: '' })

const handleLaunch = () => {
  const resourceAmount = props.town.inventory[config.resource]?.amount || 0
  const deliverySize = 10

  if (resourceAmount >= deliverySize) {
    // 1. Subtract from local town inventory immediately
    props.town.inventory[config.resource].amount -= deliverySize

    // 2. Launch the route (passing the amount if your store supports it)
    store.createTradeRoute(props.town.id, config.destId, config.resource, deliverySize)

    // 3. Reset UI
    config.destId = ''
    config.resource = ''
  } else {
    alert('Not enough resources to fill the caravan!')
  }
}
</script>

<style scoped>
.logistics-panel {
  background: var(--bg-light);
  padding: 10px;
  border-radius: 6px;
}
.setup-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}
.setup-grid select {
  background: var(--bg-dark);
  color: white;
  border: 1px solid var(--border);
  padding: 6px;
  border-radius: 4px;
  font-size: 0.8rem;
}
.btn-launch {
  grid-column: span 2;
  background: var(--accent);
  border: none;
  padding: 6px;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 4px;
}
.active-caravans {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.caravan-card {
  background: var(--bg-dark);
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid var(--border);
}
.caravan-card.cancelling {
  border-color: var(--danger);
}
.caravan-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  margin-bottom: 4px;
}
.btn-cancel {
  background: none;
  border: 1px solid var(--danger);
  color: var(--danger);
  font-size: 0.6rem;
  padding: 0 4px;
  border-radius: 3px;
  cursor: pointer;
}
.p-fill.returning {
  background: var(--text-muted);
}
.p-fill.is-cancelling {
  background: var(--danger);
}
</style>
