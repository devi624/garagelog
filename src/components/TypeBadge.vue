<script setup>
import { computed } from 'vue'
import { getRecordType } from '../utils/constants'

// Farebný štítok podľa typu záznamu (servis, olej, STK...)
const props = defineProps({
  type: {
    type: String,
    required: true
  }
})

const recordType = computed(() => getRecordType(props.type))
</script>

<template>
  <span class="type-badge" :style="{ backgroundColor: recordType.color }">
    {{ recordType.label }}
  </span>
</template>

<style scoped>
.type-badge {
  display: inline-block;
  color: #fff;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  white-space: nowrap;
}
</style>
