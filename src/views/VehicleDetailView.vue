<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useGarageStore } from '../stores/garage'
import { formatKm, formatDate, formatPrice } from '../utils/format'
import PageHeader from '../components/PageHeader.vue'
import StatCard from '../components/StatCard.vue'
import RecordTable from '../components/RecordTable.vue'
import RecordForm from '../components/RecordForm.vue'
import BaseModal from '../components/BaseModal.vue'
import EmptyState from '../components/EmptyState.vue'


const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const store = useGarageStore()
const router = useRouter()

const showRecordModal = ref(false)
const showDeleteModal = ref(false)

const vehicle = computed(() => store.getVehicleById(props.id))
const records = computed(() => store.getRecordsForVehicle(props.id))
const totalCost = computed(() => store.getCostForVehicle(props.id))

function onAddRecord(data) {
  store.addRecord(data)
  showRecordModal.value = false
}

function onDeleteRecord(recordId) {
  store.removeRecord(recordId)
}

function onDeleteVehicle() {
  store.removeVehicle(props.id)
  showDeleteModal.value = false
  router.push('/vozidla')
}
</script>

<template>
  <div v-if="vehicle">
    <PageHeader
      :title="`${vehicle.brand} ${vehicle.model}`"
      :subtitle="`${vehicle.plate} · ${vehicle.year} · ${vehicle.fuel}`"
    >
      <RouterLink :to="`/vozidla/${vehicle.id}/upravit`" class="btn btn-secondary">✏️ Upraviť</RouterLink>
      <button class="btn btn-danger" type="button" @click="showDeleteModal = true">Zmazať</button>
    </PageHeader>

    <img
      v-if="vehicle.photo"
      :src="vehicle.photo"
      :alt="`${vehicle.brand} ${vehicle.model}`"
      class="vehicle-photo"
    />

    <div class="grid grid-4">
      <StatCard label="Tachometer" :value="formatKm(vehicle.mileage)" icon="🛣️" />
      <StatCard label="Platnosť STK" :value="formatDate(vehicle.stkDate)" icon="📅" />
      <StatCard label="Počet záznamov" :value="records.length" icon="📋" />
      <StatCard label="Náklady spolu" :value="formatPrice(totalCost)" icon="💶" />
    </div>

    <p v-if="vehicle.vin" class="muted vin">VIN: {{ vehicle.vin }}</p>

    <section class="section">
      <div class="section__header">
        <h2>Servisná história</h2>
        <button class="btn" type="button" @click="showRecordModal = true">+ Nový záznam</button>
      </div>

      <RecordTable
        v-if="records.length"
        :records="records"
        deletable
        @delete="onDeleteRecord"
      />
      <EmptyState v-else message="Toto vozidlo zatiaľ nemá žiadne záznamy." />
    </section>

    <BaseModal v-if="showRecordModal" title="Nový servisný záznam" @close="showRecordModal = false">
      <RecordForm
        :vehicle-id="vehicle.id"
        :current-mileage="vehicle.mileage"
        @submit="onAddRecord"
        @cancel="showRecordModal = false"
      />
    </BaseModal>

    <BaseModal v-if="showDeleteModal" title="Zmazať vozidlo?" @close="showDeleteModal = false">
      <p>
        Naozaj chceš zmazať <strong>{{ vehicle.brand }} {{ vehicle.model }}</strong>
        a všetky jeho servisné záznamy? Túto akciu nie je možné vrátiť.
      </p>
      <div class="form-actions">
        <button class="btn btn-secondary" type="button" @click="showDeleteModal = false">Zrušiť</button>
        <button class="btn btn-danger" type="button" @click="onDeleteVehicle">Áno, zmazať</button>
      </div>
    </BaseModal>
  </div>

  <EmptyState v-else message="Vozidlo sa nenašlo." icon="🚫">
    <RouterLink to="/vozidla" class="btn">Späť na vozidlá</RouterLink>
  </EmptyState>
</template>

<style scoped>
.vehicle-photo {
  display: block;
  width: 100%;
  max-height: 340px;
  object-fit: cover;
  border-radius: var(--radius);
  margin-bottom: 1.5rem;
  box-shadow: var(--shadow);
}

.vin {
  margin-top: 1rem;
  font-family: monospace;
}

.section__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.section__header h2 {
  margin: 0;
}
</style>
