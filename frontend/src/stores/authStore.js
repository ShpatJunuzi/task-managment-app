import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import client from '@/helpers/client.js'
import { jwtDecode } from 'jwt-decode'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || null)

  async function logIn(email, password) {
  // TODO: replace with real API call when backend is ready
  // const response = await client.post('/auth/login', { email, password })
  
  const fakeToken = btoa(JSON.stringify({ 
    email, 
    role: email.includes('admin') ? 'ADMIN' : 'USER',
    sub: email,
    exp: Date.now() + 86400000
  }))
  
  token.value = fakeToken
  localStorage.setItem('token', fakeToken)
}
  function logOut() {
    token.value = null
    localStorage.removeItem('token')
  }

  const isAuthenticated = computed(() => !!token.value)

 const loggedInUser = computed(() => {
  if (!token.value) return null
  try {
    return JSON.parse(atob(token.value))
  } catch {
    return null
  }
})

  return { logIn, logOut, isAuthenticated, loggedInUser }
})