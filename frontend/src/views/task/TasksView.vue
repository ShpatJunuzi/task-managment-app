<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppToast } from '@/composables/useAppToast.js'

const router = useRouter()
const { showSuccess, showDialog } = useAppToast()

// Mock tasks data — replace with API call later
const tasks = ref([
  { id: 1, title: 'Design the UI', description: 'Create wireframes for the app', status: 'IN_PROGRESS', priority: 'HIGH', dueDate: '2026-06-10' },
  { id: 2, title: 'Setup Spring Boot', description: 'Initialize the backend project', status: 'TODO', priority: 'HIGH', dueDate: '2026-06-12' },
  { id: 3, title: 'Write API docs', description: 'Document all REST endpoints', status: 'TODO', priority: 'MEDIUM', dueDate: '2026-06-15' },
  { id: 4, title: 'Setup database', description: 'Configure PostgreSQL and Flyway', status: 'DONE', priority: 'HIGH', dueDate: '2026-06-08' },
])

const statusClass = (status) => {
  if (status === 'DONE') return 'badge bg-success'
  if (status === 'IN_PROGRESS') return 'badge bg-warning'
  return 'badge bg-secondary'
}

const priorityClass = (priority) => {
  if (priority === 'HIGH') return 'badge bg-danger'
  if (priority === 'MEDIUM') return 'badge bg-warning'
  return 'badge bg-info'
}

async function deleteTask(id) {
  const result = await showDialog(
    'Delete Task?',
    'This action cannot be undone.',
    'Yes, delete it!'
  )
  if (result.isConfirmed) {
    tasks.value = tasks.value.filter(t => t.id !== id)
    showSuccess('Task deleted successfully!')
  }
}

function editTask(id) {
  router.push({ name: 'edit-task', params: { id } })
}
</script>

<template>
  <div class="page-heading">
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
        <div class="table-responsive">
          <table class="table table-hover">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Description</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Due Date</th>
                <th>Actions</th>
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
                  <button
                    class="btn btn-sm btn-warning me-1"
                    @click="editTask(task.id)"
                  >
                    <i class="bi bi-pencil"></i>
                  </button>
                  <button
                    class="btn btn-sm btn-danger"
                    @click="deleteTask(task.id)"
                  >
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