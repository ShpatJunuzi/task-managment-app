<script setup>
import { ref, onMounted } from 'vue'
import { useTaskService } from '@/composables/useTaskService.js'
import { useAppToast } from '@/composables/useAppToast.js'
import AppSpinner from '@/components/ui/AppSpinner.vue'

const { tasks, getAllTasks, remove } = useTaskService()
const { showSuccess, showError, showDialog } = useAppToast()
const loading = ref(false)

async function loadTasks() {
  try {
    loading.value = true
    await getAllTasks()
  } catch (e) {
    showError('Failed to load tasks. Please try again.')
  } finally {
    loading.value = false
  }
}

async function deleteTask(id) {
  const result = await showDialog('Delete Task?', 'This action cannot be undone.', 'Yes, delete it!')
  if (result.isConfirmed) {
    try {
      loading.value = true
      const ok = await remove(id)
      if (ok) { showSuccess('Task deleted!'); await loadTasks() }
    } catch (e) {
      showError('Failed to delete task.')
    } finally {
      loading.value = false
    }
  }
}

const statusClass = (s) => s === 'DONE' ? 'badge bg-success' : s === 'IN_PROGRESS' ? 'badge bg-warning text-dark' : 'badge bg-secondary'
const priorityClass = (p) => p === 'HIGH' ? 'badge bg-danger' : p === 'MEDIUM' ? 'badge bg-warning text-dark' : 'badge bg-info text-dark'

onMounted(loadTasks)
</script>

<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h3>My Tasks</h3>
        <p class="text-subtitle text-muted">Manage and track all your tasks.</p>
      </div>
      <RouterLink :to="{ name: 'create-task' }" class="btn btn-primary">
        <i class="bi bi-plus-circle me-1"></i> New Task
      </RouterLink>
    </div>

    <div class="card">
      <div class="card-body">
        <div class="text-center py-4" v-if="loading">
          <AppSpinner :loading="loading" />
        </div>
        <div class="table-responsive" v-else>
          <table class="table table-hover">
            <thead>
              <tr>
                <th>#</th><th>Title</th><th>Description</th>
                <th>Priority</th><th>Status</th><th>Due Date</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="task in tasks" :key="task.id">
                <td>{{ task.id }}</td>
                <td>{{ task.title }}</td>
                <td>{{ task.description }}</td>
                <td><span :class="priorityClass(task.priority)">{{ task.priority }}</span></td>
                <td><span :class="statusClass(task.status)">{{ task.status }}</span></td>
                <td>{{ task.dueDate }}</td>
                <td>
                  <RouterLink class="btn btn-sm btn-warning me-1" :to="{ name: 'edit-task', params: { id: task.id } }">
                    <i class="bi bi-pencil"></i>
                  </RouterLink>
                  <button class="btn btn-sm btn-danger" @click="deleteTask(task.id)">
                    <i class="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
              <tr v-if="tasks.length === 0">
                <td colspan="7" class="text-center text-muted py-4">
                  No tasks found. <RouterLink :to="{ name: 'create-task' }">Create one!</RouterLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>