<script setup>
// Kartička so štatistikou (počet vozidiel, náklady...)
defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  icon: {
    type: String,
    default: '📊'
  }
})
</script>

<template>
  <div class="card stat-card">
    <span class="stat-card__icon">{{ icon }}</span>
    <div>
      <p class="stat-card__label">{{ label }}</p>
      <p class="stat-card__value">{{ value }}</p>
    </div>
  </div>
</template>

<style scoped>
.stat-card {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stat-card__icon {
  font-size: 2rem;
  background: #fff4ec;
  border-radius: 10px;
  width: 3.25rem;
  height: 3.25rem;
  display: grid;
  place-items: center;
}

.stat-card__label {
  margin: 0;
  color: var(--c-muted);
  font-size: 0.9rem;
}

.stat-card__value {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}
</style>
