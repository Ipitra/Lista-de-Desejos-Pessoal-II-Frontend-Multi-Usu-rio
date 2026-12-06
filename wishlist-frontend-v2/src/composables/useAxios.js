import axios from 'axios'

/**
 * Base URL for the Wishlist API II backend.
 * Read from Vite's environment variables so it can be configured per
 * environment without touching the source code (see .env / .env.example).
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

if (!API_BASE_URL) {
  console.warn(
    '[useAxios] VITE_API_BASE_URL is not set. Copy .env.example to .env ' +
      'and point it at your running Wishlist API II backend.',
  )
}

const TOKEN_STORAGE_KEY = 'wishlist_auth_token'
const USER_STORAGE_KEY = 'wishlist_auth_user'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Automatically attach the stored JWT as a Bearer token on every request,
// so every view can call protected endpoints through apiClient without
// repeating auth boilerplate.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

function getStoredToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY)
}

function getStoredUser() {
  const raw = localStorage.getItem(USER_STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch (error) {
    return null
  }
}

function isAuthenticated() {
  return Boolean(getStoredToken())
}

function storeSession({ access_token, user }) {
  localStorage.setItem(TOKEN_STORAGE_KEY, access_token)
  if (user) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
  }
}

function clearSession() {
  localStorage.removeItem(TOKEN_STORAGE_KEY)
  localStorage.removeItem(USER_STORAGE_KEY)
}

/**
 * Registers a new user account. Does not log the user in: the API does not
 * return a token on registration, only a confirmation message.
 */
async function register({ username, password }) {
  const response = await apiClient.post('/auth/register', { username, password })
  return response.data
}

/**
 * Logs a user in and persists the returned JWT (and user profile) to
 * localStorage so subsequent requests are authenticated automatically.
 */
async function login({ username, password }) {
  const response = await apiClient.post('/auth/login', { username, password })
  storeSession(response.data)
  return response.data
}

/** Clears the stored session. */
function logout() {
  clearSession()
}

/**
 * Composable exposing the shared, pre-configured Axios instance plus the
 * authentication helpers used across the app.
 */
export function useAxios() {
  return {
    apiClient,
    register,
    login,
    logout,
    isAuthenticated,
    getStoredUser,
    getStoredToken,
  }
}
