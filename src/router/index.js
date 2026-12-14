import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// Hash history (#/...) -> funguje na GitHub Pages bez ďalšej konfigurácie servera
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Prehľad' }
    },
    {
      path: '/vozidla',
      name: 'vehicles',
      component: () => import('../views/VehiclesView.vue'),
      meta: { title: 'Vozidlá' }
    },
    {
      path: '/vozidla/nove',
      name: 'vehicle-new',
      component: () => import('../views/VehicleFormView.vue'),
      meta: { title: 'Nové vozidlo' }
    },
    {
      path: '/vozidla/:id',
      name: 'vehicle-detail',
      component: () => import('../views/VehicleDetailView.vue'),
      props: true,
      meta: { title: 'Detail vozidla' }
    },
    {
      path: '/vozidla/:id/upravit',
      name: 'vehicle-edit',
      component: () => import('../views/VehicleFormView.vue'),
      props: true,
      meta: { title: 'Upraviť vozidlo' }
    },
    {
      path: '/dennik',
      name: 'logbook',
      component: () => import('../views/LogbookView.vue'),
      meta: { title: 'Denník údržby' }
    },
    {
      path: '/o-aplikacii',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: { title: 'O aplikácii' }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: { title: 'Stránka nenájdená' }
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

// Názov záložky v prehliadači podľa aktuálnej stránky
router.afterEach((to) => {
  document.title = `${to.meta.title ?? ''} | GarageLog`
})

export default router
