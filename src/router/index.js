import { createRouter, createWebHistory } from 'vue-router'
import Homepage from '../components/Homepage.vue'
import Contact from '../components/Contact.vue'
import Planner from '../components/Planner.vue'
import Privacy from '../components/Privacy.vue'
import Terms from '../components/Terms.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Homepage
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact
  },
  {
    path: '/planner',
    name: 'Planner',
    component: Planner
  },
  {
    path: '/privacy',
    name: 'Privacy',
    component: Privacy
  },
  {
    path: '/terms',
    name: 'Terms',
    component: Terms
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
