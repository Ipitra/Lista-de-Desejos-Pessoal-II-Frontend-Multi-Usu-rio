import { ref } from 'vue'
import { useAxios } from './useAxios'

const { login: loginRequest, register: registerRequest, logout: clearSession, getStoredUser } =
  useAxios()

// Module-level state: shared by every component that calls useAuth(), so
// authentication status updates everywhere (nav, guards' downstream UI)
// the moment login/logout happens, without a dedicated store library.
const currentUser = ref(getStoredUser())
const isAuthenticated = ref(Boolean(getStoredUser()) || Boolean(localStorage.getItem('wishlist_auth_token')))

async function login(credentials) {
  const data = await loginRequest(credentials)
  currentUser.value = data.user
  isAuthenticated.value = true
  return data
}

async function register(credentials) {
  return registerRequest(credentials)
}

function logout() {
  clearSession()
  currentUser.value = null
  isAuthenticated.value = false
}

export function useAuth() {
  return { currentUser, isAuthenticated, login, register, logout }
}
