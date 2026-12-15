<script setup>
import { computed } from 'vue'
import { formatKm, formatDate, daysUntil } from '../utils/format'

// Karta jedného vozidla 
const props = defineProps({
  vehicle: {
    type: Object,
    required: true
  },
  recordCount: {
    type: Number,
    default: 0
  }
})

const stkDays = computed(() => daysUntil(props.vehicle.stkDate))

const stkClass = computed(() => {
  if (stkDays.value === null) return ''
  if (stkDays.value < 0) return 'text-danger'
  if (stkDays.value <= 60) return 'text-warning'
  return 'text-success'
})
</script>

<template>
  <RouterLink :to="`/vozidla/${vehicle.id}`" class="card vehicle-card">
    <img
      v-if="vehicle.photo"
      :src="vehicle.photo"
      :alt="`${vehicle.brand} ${vehicle.model}`"
      class="vehicle-card__photo"
    />

    <div class="vehicle-card__top">
      <span v-if="!vehicle.photo" class="vehicle-card__icon">🚗</span>
      <span v-else />
      <span class="vehicle-card__plate">{{ vehicle.plate }}</span>
    </div>

    <h3>{{ vehicle.brand }} {{ vehicle.model }}</h3>
    <p class="muted">{{ vehicle.year }} · {{ vehicle.fuel }}</p>

    <ul class="vehicle-card__info">
      <li>
        <span>Tachometer</span>
        <strong>{{ formatKm(vehicle.mileage) }}</strong>
      </li>
      <li>
        <span>Platnosť STK</span>
        <strong :class="stkClass">{{ formatDate(vehicle.stkDate) }}</strong>
      </li>
      <li>
        <span>Záznamy</span>
        <strong>{{ recordCount }}</strong>
      </li>
    </ul>
  </RouterLink>
</template>

<style scoped>
.vehicle-card {
  display: block;
  color: inherit;
  transition: transform 0.15s, box-shadow 0.15s;
}

.vehicle-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
}

.vehicle-card__photo {
  display: block;
  width: calc(100% + 2.5rem);
  height: 160px;
  margin: -1.25rem -1.25rem 1rem;
  object-fit: cover;
  border-radius: var(--radius) var(--radius) 0 0;
}

.vehicle-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.vehicle-card__icon {
  font-size: 1.75rem;
}

.vehicle-card__plate {
  font-family: monospace;
  font-weight: 700;
  border: 2px solid var(--c-dark);
  border-radius: 4px;
  padding: 0.05rem 0.5rem;
  background: #fff;
}

.vehicle-card p {
  margin: 0 0 0.75rem;
}

.vehicle-card__info {
  list-style: none;
  padding: 0;
  margin: 0;
  border-top: 1px solid var(--c-border);
}

.vehicle-card__info li {
  display: flex;
  justify-content: space-between;
  padding: 0.4rem 0;
  font-size: 0.92rem;
}
</style>
