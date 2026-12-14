<script setup>
import { ref } from 'vue'

const links = [
  { to: '/', label: 'Prehľad' },
  { to: '/vozidla', label: 'Vozidlá' },
  { to: '/dennik', label: 'Denník údržby' },
  { to: '/o-aplikacii', label: 'O aplikácii' }
]

const isOpen = ref(false)

function closeMenu() {
  isOpen.value = false
}
</script>

<template>
  <header class="navbar">
    <div class="navbar__inner">
      <RouterLink to="/" class="navbar__logo" @click="closeMenu">
        🔧 Garage<span>Log</span>
      </RouterLink>

      <button
        class="navbar__toggle"
        type="button"
        aria-label="Menu"
        @click="isOpen = !isOpen"
      >
        ☰
      </button>

      <nav class="navbar__links" :class="{ 'navbar__links--open': isOpen }">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="navbar__link"
          @click="closeMenu"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background: var(--c-dark);
  color: #fff;
  position: sticky;
  top: 0;
  z-index: 10;
}

.navbar__inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}

.navbar__logo {
  color: #fff;
  font-size: 1.35rem;
  font-weight: 700;
}

.navbar__logo span {
  color: var(--c-primary);
}

.navbar__toggle {
  display: none;
  background: none;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
}

.navbar__links {
  display: flex;
  gap: 0.25rem;
}

.navbar__link {
  color: #cbd5e1;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
}

.navbar__link:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}

/* trieda, ktorú Vue Router pridá aktívnemu odkazu */
.navbar__link.router-link-exact-active {
  color: #fff;
  background: var(--c-primary);
}

@media (max-width: 700px) {
  .navbar__toggle {
    display: block;
  }

  .navbar__links {
    display: none;
    width: 100%;
    flex-direction: column;
    margin-top: 0.5rem;
  }

  .navbar__links--open {
    display: flex;
  }
}
</style>
