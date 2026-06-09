<script setup>
import { ref, computed, onMounted } from 'vue'
import { useTaskService } from '@/composables/useTaskService.js'
import { useAuthStore } from '@/stores/authStore.js'
import { useAppToast } from '@/composables/useAppToast.js'

const { tasks, getAllTasks } = useTaskService()
const authStore = useAuthStore()
const { showError } = useAppToast()
const loading = ref(false)

const totalTasks = computed(() => tasks.value.length)
const doneTasks = computed(() => tasks.value.filter(t => t.status === 'DONE').length)
const inProgressTasks = computed(() => tasks.value.filter(t => t.status === 'IN_PROGRESS').length)
const todoTasks = computed(() => tasks.value.filter(t => t.status === 'TODO').length)

onMounted(async () => {
  try {
    loading.value = true
    await getAllTasks()
  } catch (e) {
    showError('Failed to load tasks.')
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <div class="page-heading mb-4">
      <h3>Welcome back, {{ authStore.loggedInUser?.firstName || authStore.loggedInUser?.sub }}!</h3>
      <p class="text-subtitle text-muted">Here's a summary of your tasks.</p>
    </div>

    <div class="text-center mt-4" v-if="loading">
      <div class="spinner-border text-primary" role="status"></div>
    </div>

    <div class="row" v-else>
      <div class="col-md-3 col-sm-6 mb-4">
        <div class="card text-center">
          <div class="card-body">
            <i class="bi bi-list-check fs-1 text-primary"></i>
            <h2 class="mt-2">{{ totalTasks }}</h2>
            <p class="text-muted mb-0">Total Tasks</p>
          </div>
        </div>
      </div>
      <div class="col-md-3 col-sm-6 mb-4">
        <div class="card text-center">
          <div class="card-body">
            <i class="bi bi-hourglass-split fs-1 text-warning"></i>
            <h2 class="mt-2">{{ inProgressTasks }}</h2>
            <p class="text-muted mb-0">In Progress</p>
          </div>
        </div>
      </div>
      <div class="col-md-3 col-sm-6 mb-4">
        <div class="card text-center">
          <div class="card-body">
            <i class="bi bi-check-circle fs-1 text-success"></i>
            <h2 class="mt-2">{{ doneTasks }}</h2>
            <p class="text-muted mb-0">Completed</p>
          </div>
        </div>
      </div>
      <div class="col-md-3 col-sm-6 mb-4">
        <div class="card text-center">
          <div class="card-body">
            <i class="bi bi-clipboard fs-1 text-secondary"></i>
            <h2 class="mt-2">{{ todoTasks }}</h2>
            <p class="text-muted mb-0">To Do</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>