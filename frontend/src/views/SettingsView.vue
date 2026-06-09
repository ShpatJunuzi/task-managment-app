<script setup>
import { useAuthStore } from '@/stores/authStore.js'
const authStore = useAuthStore()
</script>

<template>
  <div>
    <div class="mb-4">
      <h3>Settings</h3>
      <p class="text-subtitle text-muted">Manage your account settings.</p>
    </div>
    <div class="card">
      <div class="card-body">
        <h5 class="mb-3">Account Information</h5>
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input type="text" class="form-control" :value="authStore.loggedInUser?.sub" disabled />
        </div>
        <div class="mb-3">
          <label class="form-label">Role</label>
          <input type="text" class="form-control" :value="authStore.loggedInUser?.role" disabled />
        </div>
      </div>
    </div>
  </div>
</template>