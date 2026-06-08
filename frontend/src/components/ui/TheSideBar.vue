<script setup>
import { initSidebar } from '@/assets/sidebar.js'
import PerfectScrollbar from 'perfect-scrollbar'
import { onMounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useAdministration } from '@/composables/useAdministration.js'

onMounted(() => {
  const sidebar = document.querySelector('.sidebar')
  if (sidebar) new PerfectScrollbar(sidebar)
  initSidebar()
})

const route = useRoute()
const isActive = (routeName) => ({ active: route.name === routeName })
const { isAdmin } = useAdministration()
</script>

<template>
  <div id="sidebar" class="active">
    <div class="sidebar-wrapper">
      <div class="sidebar-header position-relative">
        <div class="d-flex justify-content-between align-items-center">
          <div class="logo">
            <span class="fw-bold text-primary fs-5">✓ Taskflow</span>
          </div>
          <div class="sidebar-toggler x">
            <a href="#" class="sidebar-hide d-xl-none d-block">
              <i class="bi bi-x bi-middle"></i>
            </a>
          </div>
        </div>
      </div>

      <div class="sidebar-menu">
        <ul class="menu">
          <li class="sidebar-title">Main Menu</li>

          <li class="sidebar-item" :class="isActive('home')">
            <RouterLink to="/" class="sidebar-link">
              <i class="bi bi-grid-fill"></i>
              <span>Dashboard</span>
            </RouterLink>
          </li>

          <li class="sidebar-item" :class="isActive('tasks')">
            <RouterLink :to="{ name: 'tasks' }" class="sidebar-link">
              <i class="bi bi-list-check"></i>
              <span>My Tasks</span>
            </RouterLink>
          </li>

          <li class="sidebar-item" :class="isActive('create-task')">
            <RouterLink :to="{ name: 'create-task' }" class="sidebar-link">
              <i class="bi bi-plus-circle-fill"></i>
              <span>New Task</span>
            </RouterLink>
          </li>

          <li class="sidebar-title" v-if="isAdmin">Admin</li>

          <li class="sidebar-item" :class="isActive('admin')" v-if="isAdmin">
            <RouterLink :to="{ name: 'admin' }" class="sidebar-link">
              <i class="bi bi-shield-fill"></i>
              <span>Admin Panel</span>
            </RouterLink>
          </li>

        </ul>
      </div>
    </div>
  </div>
</template>