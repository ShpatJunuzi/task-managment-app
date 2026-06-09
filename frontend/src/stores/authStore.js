import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import client from '@/helpers/client.js'
import { jwtDecode } from 'jwt-decode'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || null)

  async function logIn(email, password) {
    const response = await client.post('/auth/login', { email, password })
    if (response.data.token) {
      token.value = response.data.token
      localStorage.setItem('token', token.value)
    }
  }

  async function register(firstName, lastName, email, password, role) {
    await client.post('/auth/register', { firstName, lastName, email, password, role })
  }

  function logOut() {
    token.value = null
    localStorage.removeItem('token')
  }

  const isAuthenticated = computed(() => !!token.value)

  const loggedInUser = computed(() => {
    if (!token.value) return null
    try { return jwtDecode(token.value) } catch { return null }
  })

  return { logIn, register, logOut, isAuthenticated, loggedInUser }
})