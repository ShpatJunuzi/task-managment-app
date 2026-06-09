<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTaskService } from '@/composables/useTaskService.js'
import { useAppToast } from '@/composables/useAppToast.js'

const router = useRouter()
const { create } = useTaskService()
const { showSuccess, showWarning, showError } = useAppToast()

const task = reactive({ title: '', description: '', priority: 'MEDIUM', status: 'TODO', dueDate: '' })
const loading = ref(false)

async function handleSubmit() {
  if (!task.title) { showWarning('Please enter a task title'); return }
  if (!task.dueDate) { showWarning('Please select a due date'); return }
  try {
    loading.value = true
    await create(task)
    showSuccess('Task created successfully!')
    router.push({ name: 'tasks' })
  } catch (e) {
    showError(e.response?.data?.message || 'Failed to create task.')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h3>New Task</h3>
        <p class="text-subtitle text-muted">Fill in the details to create a new task.</p>
      </div>
      <RouterLink :to="{ name: 'tasks' }" class="btn btn-secondary">
        <i class="bi bi-arrow-left me-1"></i> Back
      </RouterLink>
    </div>
    <div class="card">
      <div class="card-body">
        <form @submit.prevent="handleSubmit">
          <div class="row">
            <div class="col-md-8 mb-3">
              <label class="form-label">Task Title <span class="text-danger">*</span></label>
              <input type="text" class="form-control" placeholder="e.g. Design the login page" v-model.trim="task.title" />
            </div>
            <div class="col-md-4 mb-3">
              <label class="form-label">Due Date <span class="text-danger">*</span></label>
            <input type="date" class="form-control" v-model="task.dueDate" :min="new Date().toISOString().split('T')[0]" />
            </div>
          </div>
          <div class="mb-3">
            <label class="form-label">Description</label>
            <textarea class="form-control" rows="4" placeholder="Describe the task..." v-model.trim="task.description"></textarea>
          </div>
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Priority</label>
              <select class="form-select" v-model="task.status">
              <option value="TODO">To Do</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="DONE">Done</option>
              </select>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Status</label>
              <select class="form-select" v-model="task.status">
                <option value="TODO"> To Do</option>
                <option value="IN_PROGRESS"> In Progress</option>
                <option value="DONE"> Done</option>
              </select>
            </div>
          </div>
          <div class="d-flex gap-2 mt-3">
            <button type="submit" class="btn btn-primary" :disabled="loading">
              <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Creating...' : 'Create Task' }}
            </button>
            <RouterLink :to="{ name: 'tasks' }" class="btn btn-secondary">Cancel</RouterLink>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>