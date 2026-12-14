<script setup>
import { ref, computed } from 'vue'
import { useGarageStore } from '../stores/garage'
import { RECORD_TYPES } from '../utils/constants'
import { formatPrice } from '../utils/format'
import PageHeader from '../components/PageHeader.vue'
import SearchInput from '../components/SearchInput.vue'
import RecordTable from '../components/RecordTable.vue'
import EmptyState from '../components/EmptyState.vue'

const store = useGarageStore()

const search = ref('')
const selectedVehicle = ref('')
const selectedType = ref('')

// kombinovaný filter: vozidlo + typ + text
const filteredRecords = computed(() => {
  const query = search.value.trim().toLowerCase()
  return store.sortedRecords.filter((record) => {
    if (selectedVehicle.value && record.vehicleId !== selectedVehicle.value) return false
    if (selectedType.value && record.type !== selectedType.value) return false
    if (query) {
      const text = `${record.description} ${record.garage}`.toLowerCase()
      if (!text.includes(query)) return false
    }
    return true
  })
})

const filteredCost = computed(() =>
  filteredRecords.value.reduce((sum, record) => sum + Number(record.cost || 0), 0)
)

function resetFilters() {
  search.value = ''
  selectedVehicle.value = ''
  selectedType.value = ''
}
</script>

<template>
  <div>
    <PageHeader title="Denník údržby" subtitle="Všetky servisné záznamy na jednom mieste" />

    <div class="card filters">
      <SearchInput v-model="search" placeholder="Hľadať v popise alebo servise..." />

      <select v-model="selectedVehicle" aria-label="Vozidlo">
        <option value="">Všetky vozidlá</option>
        <option v-for="vehicle in store.vehicles" :key="vehicle.id" :value="vehicle.id">
          {{ vehicle.brand }} {{ vehicle.model }} ({{ vehicle.plate }})
        </option>
      </select>

      <select v-model="selectedType" aria-label="Typ záznamu">
        <option value="">Všetky typy</option>
        <option v-for="type in RECORD_TYPES" :key="type.value" :value="type.value">
          {{ type.label }}
        </option>
      </select>

      <button class="btn btn-secondary" type="button" @click="resetFilters">Zrušiť filtre</button>
    </div>

    <p class="summary">
      Zobrazené záznamy: <strong>{{ filteredRecords.length }}</strong> ·
      Náklady: <strong>{{ formatPrice(filteredCost) }}</strong>
    </p>

    <RecordTable
      v-if="filteredRecords.length"
      :records="filteredRecords"
      show-vehicle
      deletable
      @delete="store.removeRecord"
    />
    <EmptyState v-else message="Žiadne záznamy nezodpovedajú filtru." icon="🔎" />
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}

.filters select {
  padding: 0.55rem 0.65rem;
  border: 1px solid var(--c-border);
  border-radius: 8px;
  font: inherit;
  background: #fff;
}

.summary {
  margin: 1rem 0;
}
</style>
