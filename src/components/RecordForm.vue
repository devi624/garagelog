<script setup>
import { reactive, ref } from 'vue'
import { RECORD_TYPES } from '../utils/constants'
import PhotoUpload from './PhotoUpload.vue'

// Formulár 
const props = defineProps({
  vehicleId: {
    type: String,
    required: true
  },
  currentMileage: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  date: new Date().toISOString().slice(0, 10),
  mileage: props.currentMileage,
  type: RECORD_TYPES[0].value,
  description: '',
  cost: 0,
  garage: '',
  photos: []
})

const errors = ref({})

function validate() {
  const result = {}
  if (!form.date) result.date = 'Zadaj dátum.'
  if (!form.description.trim()) result.description = 'Zadaj popis práce.'
  if (form.mileage < 0) result.mileage = 'Neplatný stav tachometra.'
  if (form.cost < 0) result.cost = 'Cena nemôže byť záporná.'
  errors.value = result
  return Object.keys(result).length === 0
}

function onSubmit() {
  if (!validate()) return
  emit('submit', {
    ...form,
    vehicleId: props.vehicleId,
    mileage: Number(form.mileage),
    cost: Number(form.cost)
  })
}
</script>

<template>
  <form novalidate @submit.prevent="onSubmit">
    <div class="form-grid">
      <div class="form-field">
        <label for="record-date">Dátum *</label>
        <input id="record-date" v-model="form.date" type="date" />
        <span v-if="errors.date" class="form-error">{{ errors.date }}</span>
      </div>

      <div class="form-field">
        <label for="record-type">Typ</label>
        <select id="record-type" v-model="form.type">
          <option v-for="type in RECORD_TYPES" :key="type.value" :value="type.value">
            {{ type.label }}
          </option>
        </select>
      </div>

      <div class="form-field">
        <label for="record-mileage">Tachometer (km)</label>
        <input id="record-mileage" v-model.number="form.mileage" type="number" min="0" />
        <span v-if="errors.mileage" class="form-error">{{ errors.mileage }}</span>
      </div>

      <div class="form-field">
        <label for="record-cost">Cena (€)</label>
        <input id="record-cost" v-model.number="form.cost" type="number" min="0" step="0.01" />
        <span v-if="errors.cost" class="form-error">{{ errors.cost }}</span>
      </div>

      <div class="form-field form-field--full">
        <label for="record-garage">Servis / miesto</label>
        <input id="record-garage" v-model="form.garage" type="text" placeholder="napr. AutoServis Novák" />
      </div>

      <div class="form-field form-field--full">
        <label for="record-description">Popis práce *</label>
        <textarea id="record-description" v-model="form.description" rows="3" />
        <span v-if="errors.description" class="form-error">{{ errors.description }}</span>
      </div>

      <div class="form-field form-field--full">
        <span class="form-label">Fotodokumentácia (max. 4)</span>
        <PhotoUpload v-model="form.photos" :max="4" />
      </div>
    </div>

    <div class="form-actions">
      <button class="btn btn-secondary" type="button" @click="emit('cancel')">Zrušiť</button>
      <button class="btn" type="submit">Pridať záznam</button>
    </div>
  </form>
</template>
