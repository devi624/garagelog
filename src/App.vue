<script setup>
import AppNavbar from './components/AppNavbar.vue'
import { useGarageStore } from './stores/garage'

const store = useGarageStore()
</script>

<template>
  <AppNavbar />

  <div v-if="store.storageError" class="storage-error">
    ⚠️ Úložisko prehliadača je plné – posledné zmeny sa neuložili. Skús zmazať niektoré fotky.
  </div>

  <main class="container">
    <RouterView />
  </main>

  <footer class="footer">
    GarageLog © {{ new Date().getFullYear() }} projekt Frontendové technológie
  </footer>
</template>

<style scoped>
.storage-error {
  background: var(--c-danger);
  color: #fff;
  text-align: center;
  padding: 0.6rem 1rem;
}

.footer {
  text-align: center;
  padding: 1.5rem;
  color: var(--c-muted);
  font-size: 0.85rem;
  border-top: 1px solid var(--c-border);
}
</style>
