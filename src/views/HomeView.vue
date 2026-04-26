<template>
  <div class="empire-dashboard">
    <TownCard
      v-for="town in store.towns"
      :key="town.id"
      :town="town"
    />
  </div>
</template>

<script setup>
import { useGameStore } from '@/stores/state'
import TownCard from '../components/TownCard.vue'

const store = useGameStore()
</script>

<style scoped>
.empire-dashboard {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 20px;
}
</style>
