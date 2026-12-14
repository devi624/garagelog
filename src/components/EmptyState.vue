<script setup>
// Zobrazí sa, keď zoznam neobsahuje žiadne položky
defineProps({
  message: {
    type: String,
    default: 'Zatiaľ tu nič nie je.'
  },
  icon: {
    type: String,
    default: '📭'
  }
})
</script>

<template>
  <div class="empty-state">
    <span class="empty-state__icon">{{ icon }}</span>
    <p>{{ message }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  text-align: center;
  padding: 2.5rem 1rem;
  color: var(--c-muted);
  border: 2px dashed var(--c-border);
  border-radius: var(--radius);
  background: var(--c-surface);
}

.empty-state__icon {
  font-size: 2.5rem;
}
</style>
