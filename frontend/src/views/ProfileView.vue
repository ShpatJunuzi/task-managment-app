<script setup>
import { useAuthStore } from '@/stores/authStore.js'
const authStore = useAuthStore()
</script>

<template>
  <div>
    <div class="mb-4">
      <h3>My Profile</h3>
      <p class="text-subtitle text-muted">Your account details.</p>
    </div>
    <div class="card">
      <div class="card-body">
        <div class="d-flex align-items-center mb-4">
          <div class="avatar avatar-xl me-3">
            <img src="@/assets/images/faces/1.jpg" class="rounded-circle" width="80" height="80" />
          </div>
          <div>
            <h4 class="mb-0">{{ authStore.loggedInUser?.firstName }}</h4>
            <p class="text-muted mb-0">{{ authStore.loggedInUser?.sub }}</p>
            <span class="badge bg-primary mt-1">{{ authStore.loggedInUser?.role }}</span>
          </div>
        </div>
        <hr />
        <div class="row">
          <div class="col-md-6 mb-3">
            <label class="form-label text-muted">First Name</label>
            <input type="text" class="form-control" :value="authStore.loggedInUser?.firstName" disabled />
          </div>
          <div class="col-md-6 mb-3">
            <label class="form-label text-muted">Last Name</label>
            <input type="text" class="form-control" :value="authStore.loggedInUser?.lastName" disabled />
          </div>
          <div class="col-md-6 mb-3">
            <label class="form-label text-muted">Email</label>
            <input type="text" class="form-control" :value="authStore.loggedInUser?.sub" disabled />
          </div>
          <div class="col-md-6 mb-3">
            <label class="form-label text-muted">Role</label>
            <input type="text" class="form-control" :value="authStore.loggedInUser?.role" disabled />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>