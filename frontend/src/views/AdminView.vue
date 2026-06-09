<script setup>
import { ref, onMounted } from 'vue'
import { useTaskService } from '@/composables/useTaskService.js'
import { useUserService } from '@/composables/useUserService.js'
import { useAppToast } from '@/composables/useAppToast.js'
import AppSpinner from '@/components/ui/AppSpinner.vue'

const { tasks, getAllTasks } = useTaskService()
const { users, getAllUsers, deleteUser } = useUserService()
const { showSuccess, showError, showDialog } = useAppToast()

const loading = ref(false)

const statusClass = (s) => s === 'DONE' ? 'badge bg-success' : s === 'IN_PROGRESS' ? 'badge bg-warning text-dark' : 'badge bg-secondary'
const priorityClass = (p) => p === 'HIGH' ? 'badge bg-danger' : p === 'MEDIUM' ? 'badge bg-warning text-dark' : 'badge bg-info text-dark'

async function handleDeleteUser(id) {
  const result = await showDialog('Delete User?', 'This will also delete all their tasks!', 'Yes, delete!')
  if (result.isConfirmed) {
    try {
      loading.value = true
      await deleteUser(id)
      showSuccess('User deleted!')
      await getAllUsers()
    } catch (e) {
      showError('Failed to delete user.')
    } finally {
      loading.value = false
    }
  }
}

onMounted(async () => {
  try {
    loading.value = true
    await Promise.all([getAllUsers(), getAllTasks()])
  } catch (e) {
    showError('Failed to load data.')
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <div class="mb-4">
      <h3>Admin Panel</h3>
      <p class="text-subtitle text-muted">Manage users and tasks.</p>
    </div>

    <div class="text-center py-4" v-if="loading">
      <AppSpinner :loading="loading" />
    </div>

    <div v-else>

      <div class="card mb-4">
        <div class="card-header d-flex justify-content-between align-items-center">
          <h5 class="mb-0">All Users ({{ users.length }})</h5>
        </div>
        <div class="card-body">
          <div class="table-responsive">
            <table class="table table-hover">
              <thead>
                <tr>
                  <th>#</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="user in users" :key="user.id">
                  <td>{{ user.id }}</td>
                  <td>{{ user.firstName }}</td>
                  <td>{{ user.lastName }}</td>
                  <td>{{ user.email }}</td>
                  <td>
                    <span class="badge" :class="user.role === 'ADMIN' ? 'bg-danger' : 'bg-primary'">
                      {{ user.role }}
                    </span>
                  </td>
                  <td>
                    <button class="btn btn-sm btn-danger" @click="handleDeleteUser(user.id)">
                      <i class="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
                <tr v-if="users.length === 0">
                  <td colspan="6" class="text-center text-muted py-4">No users found.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

     
      <div class="card">
        <div class="card-header">
          <h5 class="mb-0">All Tasks ({{ tasks.length }})</h5>
        </div>
        <div class="card-body">
          <div class="table-responsive">
            <table class="table table-hover">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th>User ID</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="task in tasks" :key="task.id">
                  <td>{{ task.id }}</td>
                  <td>{{ task.title }}</td>
                  <td><span :class="priorityClass(task.priority)">{{ task.priority }}</span></td>
                  <td><span :class="statusClass(task.status)">{{ task.status }}</span></td>
                  <td>{{ task.dueDate }}</td>
                  <td>{{ task.userId }}</td>
                </tr>
                <tr v-if="tasks.length === 0">
                  <td colspan="6" class="text-center text-muted py-4">No tasks found.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>