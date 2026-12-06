import { createRouter, createWebHistory } from 'vue-router'
import { useAxios } from '../composables/useAxios'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Dashboard from '../views/Dashboard.vue'
import Wishlist from '../views/Wishlist.vue'
import ItemDetails from '../views/ItemDetails.vue'
import ItemForm from '../views/ItemForm.vue'

const { isAuthenticated } = useAxios()

const routes = [
  {
    path: '/',
    redirect: () => (isAuthenticated() ? { name: 'dashboard' } : { name: 'login' }),
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
    meta: { guestOnly: true },
  },
  {
    path: '/register',
    name: 'register',
    component: Register,
    meta: { guestOnly: true },
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: Dashboard,
    meta: { requiresAuth: true },
  },
  {
    path: '/wishlists/:wishlistId',
    name: 'wishlist',
    component: Wishlist,
    props: true,
    meta: { requiresAuth: true },
  },
  {
    path: '/wishlists/:wishlistId/items/:id',
    name: 'item-details',
    component: ItemDetails,
    props: true,
    meta: { requiresAuth: true },
  },
  {
    path: '/wishlists/:wishlistId/add',
    name: 'item-add',
    component: ItemForm,
    props: true,
    meta: { requiresAuth: true },
  },
  {
    path: '/wishlists/:wishlistId/items/:id/edit',
    name: 'item-edit',
    component: ItemForm,
    props: true,
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

// Protect authenticated-only routes and keep already-logged-in users away
// from the login/register forms, checking the token stored in localStorage.
router.beforeEach((to) => {
  const authenticated = isAuthenticated()

  if (to.meta.requiresAuth && !authenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.meta.guestOnly && authenticated) {
    return { name: 'dashboard' }
  }

  return true
})

export default router
