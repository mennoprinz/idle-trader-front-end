<template>
  <div class="section-label">Warehouse</div>
  <div v-if="inventory" class="inv-grid">
    <div
      v-for="(amountObject, resource) in inventory"
      :key="resource"
      class="inv-box"
      :class="{ empty: !amountObject || amountObject.amount === 0 }"
    >
      <span class="res-n">{{ resource }}</span>
      <div class="res-v-container">
        <span class="res-v">{{ amountObject?.amount?.toLocaleString() ?? 0 }}</span>
        <span class="res-max">/ {{ amountObject?.maxAmount ?? 0 }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['inventory'])
</script>

<style scoped>
.inv-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.inv-box {
  background: var(--bg-dark);
  padding: 6px 10px;
  border-radius: 4px;
  border: 1px solid var(--border);
  font-size: 0.7rem;
  min-width: 60px;
}
.inv-box.empty {
  opacity: 0.3;
}
.res-n {
  display: block;
  font-size: 0.55rem;
  color: var(--text-muted);
  text-transform: capitalize;
}

.res-v-container {
  display: flex;
  align-items: baseline;
  gap: 2px;
}
.res-v {
  font-weight: bold;
  color: #fff;
}
.res-max {
  font-size: 0.5rem;
  color: var(--text-muted);
}

/* Tiny progress bar under the numbers */
.mini-progress {
  margin-top: 4px;
  height: 2px;
  background: rgba(255, 255, 255, 0.1);
  width: 100%;
}
.mini-fill {
  height: 100%;
  background: var(--primary, #3498db);
  transition: width 0.3s ease;
}
</style>
