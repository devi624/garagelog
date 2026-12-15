<script setup>
import { reactive, ref } from 'vue'
import { FUEL_TYPES } from '../utils/constants'
import PhotoUpload from './PhotoUpload.vue'

// Formulár pre pridanie aj úpravu vozidla.

const props = defineProps({
  initial: {
    type: Object,
    default: () => ({})
  },
  submitLabel: {
    type: String,
    default: 'Uložiť'
  }
})

const emit = defineEmits(['submit', 'cancel'])


const form = reactive({
  brand: props.initial.brand ?? '',
  model: props.initial.model ?? '',
  year: props.initial.year ?? new Date().getFullYear(),
  plate: props.initial.plate ?? '',
  vin: props.initial.vin ?? '',
  fuel: props.initial.fuel ?? FUEL_TYPES[0],
  mileage: props.initial.mileage ?? 0,
  stkDate: props.initial.stkDate ?? '',
  
  photos: props.initial.photo ? [props.initial.photo] : []
})

const errors = ref({})

function validate() {
  const result = {}
  if (!form.brand.trim()) result.brand = 'Zadaj značku.'
  if (!form.model.trim()) result.model = 'Zadaj model.'
  if (!form.plate.trim()) result.plate = 'Zadaj ŠPZ.'
  if (form.year < 1950 || form.year > new Date().getFullYear() + 1) {
    result.year = 'Neplatný rok výroby.'
  }
  if (form.mileage < 0) result.mileage = 'Tachometer nemôže byť záporný.'
  errors.value = result
  return Object.keys(result).length === 0
}

function onSubmit() {
  if (!validate()) return
  const { photos, ...data } = form
  emit('submit', {
    ...data,
    photo: photos[0] ?? '',
    plate: form.plate.toUpperCase().replace(/\s/g, ''),
    year: Number(form.year),
    mileage: Number(form.mileage)
  })
}
</script>

<template>
  <form class="card" novalidate @submit.prevent="onSubmit">
    <div class="form-grid">
      <div class="form-field">
        <label for="brand">Značka *</label>
        <input id="brand" v-model="form.brand" type="text" placeholder="napr. Škoda" />
        <span v-if="errors.brand" class="form-error">{{ errors.brand }}</span>
      </div>

      <div class="form-field">
        <label for="model">Model *</label>
        <input id="model" v-model="form.model" type="text" placeholder="napr. Fabia" />
        <span v-if="errors.model" class="form-error">{{ errors.model }}</span>
      </div>

      <div class="form-field">
        <label for="year">Rok výroby</label>
        <input id="year" v-model.number="form.year" type="number" />
        <span v-if="errors.year" class="form-error">{{ errors.year }}</span>
      </div>

      <div class="form-field">
        <label for="plate">ŠPZ *</label>
        <input id="plate" v-model="form.plate" type="text" placeholder="BA000AA" />
        <span v-if="errors.plate" class="form-error">{{ errors.plate }}</span>
      </div>

      <div class="form-field">
        <label for="vin">VIN</label>
        <input id="vin" v-model="form.vin" type="text" maxlength="17" />
      </div>

      <div class="form-field">
        <label for="fuel">Palivo</label>
        <select id="fuel" v-model="form.fuel">
          <option v-for="fuel in FUEL_TYPES" :key="fuel" :value="fuel">{{ fuel }}</option>
        </select>
      </div>

      <div class="form-field">
        <label for="mileage">Stav tachometra (km)</label>
        <input id="mileage" v-model.number="form.mileage" type="number" min="0" />
        <span v-if="errors.mileage" class="form-error">{{ errors.mileage }}</span>
      </div>

      <div class="form-field">
        <label for="stkDate">Platnosť STK do</label>
        <input id="stkDate" v-model="form.stkDate" type="date" />
      </div>

      <div class="form-field form-field--full">
        <span class="form-label">Fotka vozidla</span>
        <PhotoUpload v-model="form.photos" :max="1" />
      </div>
    </div>

    <div class="form-actions">
      <button class="btn btn-secondary" type="button" @click="emit('cancel')">Zrušiť</button>
      <button class="btn" type="submit">{{ submitLabel }}</button>
    </div>
  </form>
</template>
