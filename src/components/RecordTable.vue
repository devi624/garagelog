<script setup>
import { ref } from 'vue'
import TypeBadge from './TypeBadge.vue'
import BaseModal from './BaseModal.vue'
import PhotoGallery from './PhotoGallery.vue'
import { useGarageStore } from '../stores/garage'
import { formatDate, formatKm, formatPrice } from '../utils/format'

// Tabuľka servisných záznamov – použitá na prehľade, v detaile vozidla aj v denníku
defineProps({
  records: {
    type: Array,
    required: true
  },
  showVehicle: {
    type: Boolean,
    default: false
  },
  deletable: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['delete'])

const store = useGarageStore()

// fotky záznamu
const openedPhotos = ref(null)

function vehicleName(vehicleId) {
  const vehicle = store.getVehicleById(vehicleId)
  return vehicle ? `${vehicle.brand} ${vehicle.model}` : '—'
}
</script>

<template>
  <div class="table-wrapper card">
    <table class="record-table">
      <thead>
        <tr>
          <th>Dátum</th>
          <th v-if="showVehicle">Vozidlo</th>
          <th>Typ</th>
          <th>Popis</th>
          <th>Tachometer</th>
          <th>Servis</th>
          <th>Foto</th>
          <th class="text-right">Cena</th>
          <th v-if="deletable" />
        </tr>
      </thead>
      <tbody>
        <tr v-for="record in records" :key="record.id">
          <td>{{ formatDate(record.date) }}</td>
          <td v-if="showVehicle">
            <RouterLink :to="`/vozidla/${record.vehicleId}`">
              {{ vehicleName(record.vehicleId) }}
            </RouterLink>
          </td>
          <td><TypeBadge :type="record.type" /></td>
          <td>{{ record.description }}</td>
          <td>{{ formatKm(record.mileage) }}</td>
          <td>{{ record.garage || '—' }}</td>
          <td>
            <button
              v-if="record.photos?.length"
              class="btn btn-secondary btn-sm"
              type="button"
              title="Zobraziť fotky"
              @click="openedPhotos = record.photos"
            >
              📷 {{ record.photos.length }}
            </button>
            <span v-else class="muted">—</span>
          </td>
          <td class="text-right">{{ formatPrice(record.cost) }}</td>
          <td v-if="deletable">
            <button
              class="btn btn-secondary btn-sm"
              type="button"
              title="Zmazať záznam"
              @click="emit('delete', record.id)"
            >
              🗑
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <BaseModal v-if="openedPhotos" title="Fotodokumentácia" @close="openedPhotos = null">
      <PhotoGallery :photos="openedPhotos" />
    </BaseModal>
  </div>
</template>

<style scoped>
.table-wrapper {
  padding: 0;
  overflow-x: auto;
}

.record-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92rem;
}

.record-table th,
.record-table td {
  padding: 0.7rem 0.9rem;
  text-align: left;
  border-bottom: 1px solid var(--c-border);
}

.record-table th {
  background: #f9fafb;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--c-muted);
}

.record-table tbody tr:hover {
  background: #fffaf5;
}

.record-table tbody tr:last-child td {
  border-bottom: none;
}

.text-right {
  text-align: right !important;
  white-space: nowrap;
}
</style>
