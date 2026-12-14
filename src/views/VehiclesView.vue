<script setup>
import { ref, computed } from 'vue'
import { useGarageStore } from '../stores/garage'
import PageHeader from '../components/PageHeader.vue'
import SearchInput from '../components/SearchInput.vue'
import VehicleCard from '../components/VehicleCard.vue'
import EmptyState from '../components/EmptyState.vue'

const store = useGarageStore()
const search = ref('')

// filtrovanie podľa značky, modelu alebo ŠPZ
const filteredVehicles = computed(() => {
  const query = search.value.trim().toLowerCase()
  if (!query) return store.vehicles
  return store.vehicles.filter((vehicle) =>
    `${vehicle.brand} ${vehicle.model} ${vehicle.plate}`.toLowerCase().includes(query)
  )
})
</script>

<template>
  <div>
    <PageHeader title="Vozidlá" :subtitle="`Počet vozidiel: ${store.vehicleCount}`">
      <RouterLink to="/vozidla/nove" class="btn">+ Pridať vozidlo</RouterLink>
    </PageHeader>

    <div class="toolbar">
      <SearchInput v-model="search" placeholder="Hľadať podľa značky, modelu alebo ŠPZ..." />
    </div>

    <div v-if="filteredVehicles.length" class="grid grid-3">
      <VehicleCard
        v-for="vehicle in filteredVehicles"
        :key="vehicle.id"
        :vehicle="vehicle"
        :record-count="store.getRecordsForVehicle(vehicle.id).length"
      />
    </div>
    <EmptyState v-else message="Nenašlo sa žiadne vozidlo." icon="🔎" />
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  margin-bottom: 1.25rem;
}
</style>
