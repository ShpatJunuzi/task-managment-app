import { ref } from 'vue'
import client from '@/helpers/client.js'

export function useUserService() {
  const users = ref([])

  async function getAllUsers() {
    const response = await client.get('/users')
    if (response.status === 200) users.value = response.data
  }

  async function deleteUser(id) {
    const response = await client.delete(`/users/${id}`)
    return response.status === 204
  }

  return { users, getAllUsers, deleteUser }
}