import { ref } from 'vue'
import client from '@/helpers/client.js'

export function useTaskService() {
  const tasks = ref([])

  async function getAllTasks() {
    const response = await client.get('/tasks')
    if (response.status === 200) tasks.value = response.data
  }

  async function getById(id) {
    const response = await client.get(`/tasks/${id}`)
    return response.status === 200 ? response.data : null
  }

  async function create(task) {
    const response = await client.post('/tasks', task)
    return response.status === 201 ? response.data : null
  }

  async function update(id, task) {
    const response = await client.put(`/tasks/${id}`, task)
    return response.status === 200 ? response.data : null
  }

  async function remove(id) {
    const response = await client.delete(`/tasks/${id}`)
    return response.status === 204
  }

  return { tasks, getAllTasks, getById, create, update, remove }
}