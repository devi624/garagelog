// Typy servisných záznamov – použité vo formulári, filtri aj v odznaku 
export const RECORD_TYPES = [
  { value: 'servis', label: 'Pravidelný servis', color: '#2563eb' },
  { value: 'olej', label: 'Výmena oleja', color: '#d97706' },
  { value: 'pneu', label: 'Pneumatiky', color: '#475569' },
  { value: 'stk', label: 'STK / EK', color: '#16a34a' },
  { value: 'oprava', label: 'Oprava', color: '#dc2626' },
  { value: 'tankovanie', label: 'Tankovanie', color: '#7c3aed' },
  { value: 'ine', label: 'Iné', color: '#6b7280' }
]

export const FUEL_TYPES = ['Benzín', 'Nafta', 'LPG', 'Hybrid', 'Elektro']

export function getRecordType(value) {
  return RECORD_TYPES.find((type) => type.value === value) ?? RECORD_TYPES[RECORD_TYPES.length - 1]
}
