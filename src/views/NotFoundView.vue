<script setup>
import EmptyState from '../components/EmptyState.vue'
</script>

<template>
  <EmptyState message="Stránka neexistuje (404)." icon="🛑">
    <RouterLink to="/" class="btn">Späť na prehľad</RouterLink>
  </EmptyState>
</template>
