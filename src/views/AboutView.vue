<script setup>
import { ref } from 'vue'
import { useGarageStore } from '../stores/garage'
import PageHeader from '../components/PageHeader.vue'
import BaseModal from '../components/BaseModal.vue'

const store = useGarageStore()
const showResetModal = ref(false)

function onReset() {
  store.resetData()
  showResetModal.value = false
}
</script>

<template>
  <div>
    <PageHeader title="O aplikácii" />

    <div class="card about">
      <h2>🔧 GarageLog</h2>
      <p>
        GarageLog je digitálna servisná knižka a denník údržby vozidla. Umožňuje evidovať
        vozidlá, zapisovať servisné úkony, výmeny oleja, pneumatík či STK a sledovať, koľko
        ťa auto stojí.
      </p>

      <h3>Funkcie</h3>
      <ul>
        <li>evidencia viacerých vozidiel (značka, model, ŠPZ, VIN, tachometer, STK)</li>
        <li>servisná história každého vozidla</li>
        <li>denník údržby s filtrovaním podľa vozidla, typu a textu</li>
        <li>upozornenie na blížiacu sa STK</li>
        <li>dáta sa ukladajú do localStorage prehliadača</li>
      </ul>

      <h3>Použité technológie</h3>
      <ul>
        <li>Vue.js 3 (Composition API, &lt;script setup&gt;)</li>
        <li>Vue Router 4</li>
        <li>Pinia (state management)</li>
        <li>Vite, HTML5, CSS3</li>
      </ul>

      <div class="form-actions">
        <button class="btn btn-secondary" type="button" @click="showResetModal = true">
          Obnoviť ukážkové dáta
        </button>
      </div>
    </div>

    <BaseModal v-if="showResetModal" title="Obnoviť dáta?" @close="showResetModal = false">
      <p>Všetky tvoje vozidlá a záznamy sa nahradia ukážkovými dátami.</p>
      <div class="form-actions">
        <button class="btn btn-secondary" type="button" @click="showResetModal = false">Zrušiť</button>
        <button class="btn btn-danger" type="button" @click="onReset">Obnoviť</button>
      </div>
    </BaseModal>
  </div>
</template>

<style scoped>
.about h3 {
  margin-top: 1.25rem;
}
</style>
