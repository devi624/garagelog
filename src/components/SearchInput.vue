<script setup>
// Vyhľadávacie pole s podporou v-model (props modelValue + emit update:modelValue)
defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'Hľadať...'
  }
})

const emit = defineEmits(['update:modelValue'])

function onInput(event) {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <div class="search-input">
    <span class="search-input__icon">🔍</span>
    <input
      type="search"
      :value="modelValue"
      :placeholder="placeholder"
      @input="onInput"
    />
  </div>
</template>

<style scoped>
.search-input {
  position: relative;
  flex: 1;
  min-width: 220px;
}

.search-input__icon {
  position: absolute;
  left: 0.65rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.9rem;
}

.search-input input {
  width: 100%;
  padding: 0.55rem 0.75rem 0.55rem 2.1rem;
  border: 1px solid var(--c-border);
  border-radius: 8px;
  font: inherit;
}
</style>
