<script setup>
import { computed } from 'vue'
import { useGarageStore } from '../stores/garage'
import { formatPrice, formatDate } from '../utils/format'
import PageHeader from '../components/PageHeader.vue'
import StatCard from '../components/StatCard.vue'
import VehicleCard from '../components/VehicleCard.vue'
import RecordTable from '../components/RecordTable.vue'
import EmptyState from '../components/EmptyState.vue'

const store = useGarageStore()

// posledných 5 záznamov
const latestRecords = computed(() => store.sortedRecords.slice(0, 5))

function stkText(daysLeft) {
  if (daysLeft < 0) return `STK vypršala pred ${Math.abs(daysLeft)} dňami!`
  if (daysLeft === 0) return 'STK vyprší dnes!'
  return `STK vyprší o ${daysLeft} dní`
}
</script>

<template>
  <div>
    <PageHeader title="Prehľad" subtitle="Digitálna servisná knižka všetkých tvojich vozidiel">
      <RouterLink to="/vozidla/nove" class="btn">+ Pridať vozidlo</RouterLink>
    </PageHeader>

    <div class="grid grid-4">
      <StatCard label="Vozidlá" :value="store.vehicleCount" icon="🚗" />
      <StatCard label="Servisné záznamy" :value="store.recordCount" icon="📋" />
      <StatCard label="Celkové náklady" :value="formatPrice(store.totalCost)" icon="💶" />
      <StatCard label="Blížiace sa STK" :value="store.upcomingStk.length" icon="⚠️" />
    </div>

    <section v-if="store.upcomingStk.length" class="section">
      <h2>Upozornenia</h2>
      <div class="alerts">
        <RouterLink
          v-for="vehicle in store.upcomingStk"
          :key="vehicle.id"
          :to="`/vozidla/${vehicle.id}`"
          class="alert"
          :class="{ 'alert--danger': vehicle.daysLeft < 0 }"
        >
          <strong>{{ vehicle.brand }} {{ vehicle.model }} ({{ vehicle.plate }})</strong>
          <span>{{ stkText(vehicle.daysLeft) }} – {{ formatDate(vehicle.stkDate) }}</span>
        </RouterLink>
      </div>
    </section>

    <section class="section">
      <h2>Moje vozidlá</h2>
      <div v-if="store.vehicles.length" class="grid grid-3">
        <VehicleCard
          v-for="vehicle in store.vehicles"
          :key="vehicle.id"
          :vehicle="vehicle"
          :record-count="store.getRecordsForVehicle(vehicle.id).length"
        />
      </div>
      <EmptyState v-else message="Zatiaľ nemáš pridané žiadne vozidlo." icon="🚙">
        <RouterLink to="/vozidla/nove" class="btn">Pridať prvé vozidlo</RouterLink>
      </EmptyState>
    </section>

    <section class="section">
      <h2>Posledné záznamy</h2>
      <RecordTable v-if="latestRecords.length" :records="latestRecords" show-vehicle />
      <EmptyState v-else message="Žiadne servisné záznamy." />
    </section>
  </div>
</template>

<style scoped>
.alerts {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.alert {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.8rem 1rem;
  border-radius: var(--radius);
  background: #fff7ed;
  border-left: 4px solid var(--c-warning);
  color: var(--c-text);
}

.alert--danger {
  background: #fef2f2;
  border-left-color: var(--c-danger);
}
</style>
