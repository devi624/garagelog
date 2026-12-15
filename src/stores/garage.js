import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { createId, daysUntil } from '../utils/format'
import { seedVehicles, seedRecords } from '../utils/seed'

const STORAGE_KEY = 'garagelog-data'

// Načítanie uložených dát z localStorage 
function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (error) {
    console.error('Nepodarilo sa načítať dáta:', error)
  }
  return null
}


export const useGarageStore = defineStore('garage', () => {
  const saved = loadFromStorage()

  //kópia, aby sme nemenili pôvodné ukážkové dáta
  const vehicles = ref(saved?.vehicles ?? structuredClone(seedVehicles))
  const records = ref(saved?.records ?? structuredClone(seedRecords))

  // true, ak sa dáta nepodarilo uložiť (napr. plný localStorage kvôli fotkám)
  const storageError = ref(false)

 
  const vehicleCount = computed(() => vehicles.value.length)
  const recordCount = computed(() => records.value.length)

  const totalCost = computed(() =>
    records.value.reduce((sum, record) => sum + Number(record.cost || 0), 0)
  )

  // Záznamy zoradené od najnovšieho
  const sortedRecords = computed(() =>
    [...records.value].sort((a, b) => new Date(b.date) - new Date(a.date))
  )

  // Vozidlá, ktorým STK vyprší do 60 dní (alebo už vypršala)
  const upcomingStk = computed(() =>
    vehicles.value
      .map((vehicle) => ({ ...vehicle, daysLeft: daysUntil(vehicle.stkDate) }))
      .filter((vehicle) => vehicle.daysLeft !== null && vehicle.daysLeft <= 60)
      .sort((a, b) => a.daysLeft - b.daysLeft)
  )

  function getVehicleById(id) {
    return vehicles.value.find((vehicle) => vehicle.id === id)
  }

  function getRecordsForVehicle(vehicleId) {
    return sortedRecords.value.filter((record) => record.vehicleId === vehicleId)
  }

  function getCostForVehicle(vehicleId) {
    return records.value
      .filter((record) => record.vehicleId === vehicleId)
      .reduce((sum, record) => sum + Number(record.cost || 0), 0)
  }

  // ===== ACTIONS =====
  function addVehicle(data) {
    const vehicle = { ...data, id: createId() }
    vehicles.value.push(vehicle)
    return vehicle.id
  }

  function updateVehicle(id, data) {
    const index = vehicles.value.findIndex((vehicle) => vehicle.id === id)
    if (index !== -1) {
      vehicles.value[index] = { ...vehicles.value[index], ...data, id }
    }
  }

  function removeVehicle(id) {
    vehicles.value = vehicles.value.filter((vehicle) => vehicle.id !== id)
    // spolu s vozidlom zmažeme aj jeho záznamy
    records.value = records.value.filter((record) => record.vehicleId !== id)
  }

  function addRecord(data) {
    const record = { ...data, id: createId() }
    records.value.push(record)

    // ak je stav tachometra vyšší ako pri vozidle, aktualizujeme ho
    const vehicle = getVehicleById(data.vehicleId)
    if (vehicle && Number(data.mileage) > Number(vehicle.mileage)) {
      vehicle.mileage = Number(data.mileage)
    }
  }

  function removeRecord(id) {
    records.value = records.value.filter((record) => record.id !== id)
  }

  function resetData() {
    vehicles.value = structuredClone(seedVehicles)
    records.value = structuredClone(seedRecords)
  }

  // Pri každej zmene stavu uložíme dáta do localStorage
  watch(
    [vehicles, records],
    () => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ vehicles: vehicles.value, records: records.value })
        )
        storageError.value = false
      } catch {
        // QuotaExceededError – úložisko je plné
        storageError.value = true
      }
    },
    { deep: true }
  )

  return {
    vehicles,
    records,
    storageError,
    vehicleCount,
    recordCount,
    totalCost,
    sortedRecords,
    upcomingStk,
    getVehicleById,
    getRecordsForVehicle,
    getCostForVehicle,
    addVehicle,
    updateVehicle,
    removeVehicle,
    addRecord,
    removeRecord,
    resetData
  }
})
