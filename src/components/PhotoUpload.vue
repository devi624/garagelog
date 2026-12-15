<script setup>
import { ref, computed } from 'vue'
import { compressImage } from '../utils/image'

// Nahrávanie fotiek s
const props = defineProps({
  modelValue: {
    type: Array,
    default: () => []
  },
  max: {
    type: Number,
    default: 4
  }
})

const emit = defineEmits(['update:modelValue'])

const error = ref('')
const loading = ref(false)

const canAddMore = computed(() => props.modelValue.length < props.max)

async function onFileChange(event) {
  const files = Array.from(event.target.files)
  error.value = ''

  const freeSlots = props.max - props.modelValue.length
  if (files.length > freeSlots) {
    error.value = `Môžeš pridať najviac ${props.max} fotiek.`
  }

  loading.value = true
  try {
    const images = await Promise.all(files.slice(0, freeSlots).map((file) => compressImage(file)))
  
    emit('update:modelValue', [...props.modelValue, ...images])
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
    event.target.value = '' 
  }
}

function removePhoto(index) {
  emit(
    'update:modelValue',
    props.modelValue.filter((_, i) => i !== index)
  )
}
</script>

<template>
  <div class="photo-upload">
    <div class="photo-upload__list">
      <div v-for="(photo, index) in modelValue" :key="index" class="photo-upload__item">
        <img :src="photo" alt="Nahraná fotka" />
        <button type="button" class="photo-upload__remove" title="Odstrániť" @click="removePhoto(index)">
          ✕
        </button>
      </div>

      <label v-if="canAddMore" class="photo-upload__add">
        <input type="file" accept="image/*" :multiple="max > 1" @change="onFileChange" />
        <span>{{ loading ? 'Načítavam...' : '📷 Pridať fotku' }}</span>
      </label>
    </div>

    <span v-if="error" class="form-error">{{ error }}</span>
  </div>
</template>

<style scoped>
.photo-upload__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.photo-upload__item,
.photo-upload__add {
  width: 96px;
  height: 96px;
  border-radius: 8px;
  position: relative;
  overflow: hidden;
}

.photo-upload__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-upload__remove {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 22px;
  height: 22px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  font-size: 0.7rem;
  cursor: pointer;
}

.photo-upload__add {
  border: 2px dashed var(--c-border);
  display: grid;
  place-items: center;
  text-align: center;
  font-size: 0.8rem;
  color: var(--c-muted);
  cursor: pointer;
}

.photo-upload__add:hover {
  border-color: var(--c-primary);
  color: var(--c-primary);
}

.photo-upload__add input {
  display: none;
}
</style>
