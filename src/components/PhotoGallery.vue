<script setup>
import { ref } from 'vue'
import BaseModal from './BaseModal.vue'

// Mriežka náhľadov – po kliknutí sa fotka zobrazí zväčšená v modálnom okne
defineProps({
  photos: {
    type: Array,
    required: true
  }
})

const selectedPhoto = ref(null)
</script>

<template>
  <div class="gallery">
    <button
      v-for="(photo, index) in photos"
      :key="index"
      type="button"
      class="gallery__thumb"
      @click="selectedPhoto = photo"
    >
      <img :src="photo" :alt="`Fotka ${index + 1}`" />
    </button>

    <BaseModal v-if="selectedPhoto" title="Fotodokumentácia" @close="selectedPhoto = null">
      <img :src="selectedPhoto" alt="Zväčšená fotka" class="gallery__full" />
    </BaseModal>
  </div>
</template>

<style scoped>
.gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.gallery__thumb {
  width: 110px;
  height: 80px;
  padding: 0;
  border: 1px solid var(--c-border);
  border-radius: 8px;
  overflow: hidden;
  cursor: zoom-in;
  background: none;
}

.gallery__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery__full {
  width: 100%;
  border-radius: 8px;
}
</style>
