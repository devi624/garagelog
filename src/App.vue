<script setup>
import AppNavbar from './components/AppNavbar.vue'
</script>

<template>
  <AppNavbar />

  <main class="container">
    <RouterView />
  </main>

  <footer class="footer">
    GarageLog © {{ new Date().getFullYear() }} · projekt na Frontendové technológie
  </footer>
</template>

<style scoped>
.footer {
  text-align: center;
  padding: 1.5rem;
  color: var(--c-muted);
  font-size: 0.85rem;
  border-top: 1px solid var(--c-border);
}
</style>
