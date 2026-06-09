import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore.js'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/LoginView.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/auth/RegisterView.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    component: () => import('@/components/ui/TheLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'home', component: () => import('@/views/HomeView.vue') },
      { path: 'tasks', name: 'tasks', component: () => import('@/views/task/TasksView.vue') },
      { path: 'tasks/create', name: 'create-task', component: () => import('@/views/task/CreateTaskView.vue') },
      { path: 'tasks/:id/edit', name: 'edit-task', component: () => import('@/views/task/EditTaskView.vue') },
      { path: 'admin', name: 'admin', component: () => import('@/views/AdminView.vue'), meta: { roles: ['ADMIN'] } },
      { path: 'settings', name: 'settings', component: () => import('@/views/SettingsView.vue') },
      { path: 'wallet', name: 'wallet', component: () => import('@/views/WalletView.vue') },
      { path: 'profile', name: 'profile', component: () => import('@/views/ProfileView.vue') },
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue')
  }
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to, from) => {
  const authStore = useAuthStore()

  if (to.meta.roles && authStore.isAuthenticated) {
    const isAllowed = to.meta.roles.includes(authStore.loggedInUser?.role)
    if (!isAllowed) return { name: 'home' }
  }

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if ((to.name === 'login' || to.name === 'register') && authStore.isAuthenticated) {
    return { name: 'home' }
  }
})

export default router