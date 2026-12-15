# 🔧 GarageLog

Digitálna servisná knižka a denník údržby vozidla.

## Funkcie

- evidencia vozidiel (pridanie, úprava, zmazanie)
- servisná história každého vozidla (servis, olej, pneumatiky, STK, opravy...)
- denník údržby s filtrovaním podľa vozidla, typu a textu
- prehľad so štatistikami a upozornením na blížiacu sa STK
- dáta sa ukladajú do `localStorage`, takže po obnovení stránky nezmiznú

## Technológie

- Vue.js 3 – Composition API (`<script setup>`)
- Vue Router 4 – podstránky (hash history kvôli GitHub Pages)
- Pinia – state management (setup store)
- Vite, HTML5, CSS3 (bez CSS frameworku)

## Štruktúra projektu

```
src/
├── assets/main.css        # globálne štýly
├── components/            # znovupoužiteľné komponenty
│   ├── AppNavbar.vue      # navigácia
│   ├── PageHeader.vue     # nadpis stránky + slot na tlačidlá
│   ├── StatCard.vue       # kartička so štatistikou
│   ├── VehicleCard.vue    # karta vozidla
│   ├── RecordTable.vue    # tabuľka servisných záznamov (emit 'delete')
│   ├── VehicleForm.vue    # formulár vozidla (emit 'submit' / 'cancel')
│   ├── RecordForm.vue     # formulár záznamu
│   ├── BaseModal.vue      # modálne okno (Teleport + slot)
│   ├── SearchInput.vue    # vyhľadávanie s v-model
│   ├── TypeBadge.vue      # farebný štítok typu záznamu
│   └── EmptyState.vue     # prázdny stav
├── views/                 # podstránky (Vue Router)
├── stores/garage.js       # Pinia store
├── router/index.js        # definícia ciest
└── utils/                 # pomocné funkcie, konštanty, ukážkové dáta
```

## Podstránky

| Cesta | Stránka |
|---|---|
| `/` | Prehľad |
| `/vozidla` | Zoznam vozidiel |
| `/vozidla/nove` | Pridanie vozidla |
| `/vozidla/:id` | Detail vozidla + servisná história |
| `/vozidla/:id/upravit` | Úprava vozidla |
| `/dennik` | Denník údržby |
| `/o-aplikacii` | O aplikácii |

## Spustene na Github pages

Stránka sa automaticky nasadí na GitHub Pages cez GitHub Actions (`.github/workflows/deploy.yml`) pri každom pushi do vetvy `main`.
