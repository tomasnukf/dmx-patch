import { createRouter, createWebHashHistory } from 'vue-router'
import OverviewView from '../views/OverviewView.vue'
import FixturesView from '../views/FixturesView.vue'
import PatchView from '../views/PatchView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'overview', component: OverviewView },
    { path: '/svetla', name: 'fixtures', component: FixturesView },
    { path: '/patch', name: 'patch', component: PatchView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
