<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useGarageStore } from '../stores/garage'
import PageHeader from '../components/PageHeader.vue'
import VehicleForm from '../components/VehicleForm.vue'
import EmptyState from '../components/EmptyState.vue'

// Rovnaký view slúži na pridanie (bez id) aj úpravu (s id) vozidla
const props = defineProps({
  id: {
    type: String,
    default: ''
  }
})

const store = useGarageStore()
const router = useRouter()

const isEdit = computed(() => Boolean(props.id))
const vehicle = computed(() => (isEdit.value ? store.getVehicleById(props.id) : null))

function onSubmit(data) {
  if (isEdit.value) {
    store.updateVehicle(props.id, data)
    router.push(`/vozidla/${props.id}`)
  } else {
    const newId = store.addVehicle(data)
    router.push(`/vozidla/${newId}`)
  }
}

function onCancel() {
  router.back()
}
</script>

<template>
  <div>
    <PageHeader
      :title="isEdit ? 'Upraviť vozidlo' : 'Nové vozidlo'"
      subtitle="Polia označené * sú povinné"
    />

    <EmptyState v-if="isEdit && !vehicle" message="Vozidlo sa nenašlo." icon="🚫" />

    <VehicleForm
      v-else
      :key="id || 'new'"
      :initial="vehicle ?? {}"
      :submit-label="isEdit ? 'Uložiť zmeny' : 'Pridať vozidlo'"
      @submit="onSubmit"
      @cancel="onCancel"
    />
  </div>
</template>
