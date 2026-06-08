<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppToast } from '@/composables/useAppToast.js'

const reg = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  role: 'USER'
})

const loading = ref(false)
const router = useRouter()
const { showWarning, showSuccess } = useAppToast()

async function handleSubmit() {
  if (!reg.firstName || !reg.email || !reg.password) {
    showWarning('Please fill in all required fields')
    return
  }
  if (!reg.email.includes('@')) {
    showWarning('Please enter a valid email')
    return
  }
  if (reg.password.length < 8) {
    showWarning('Password must be at least 8 characters')
    return
  }

  try {
    loading.value = true
    // TODO: replace with real API call
    // await client.post('/auth/register', { ...reg })
    showSuccess('Account created! You can now log in.')
    await router.push('/login')
  } catch (e) {
    showWarning('Registration failed. Please try again.')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div id="auth">
    <div class="row h-100">

      <!-- Left side - form -->
      <div class="col-lg-5 col-12">
        <div id="auth-left">
          <div class="auth-logo"></div>
          <h1 class="auth-title">Sign up.</h1>
          <p class="auth-subtitle mb-5">Create your Taskflow account.</p>

          <form @submit.prevent="handleSubmit">
            <div class="row">
              <div class="col-6">
                <div class="form-group position-relative has-icon-left mb-4">
                  <input
                    type="text"
                    class="form-control form-control-xl"
                    placeholder="First name"
                    v-model.trim="reg.firstName"
                  />
                  <div class="form-control-icon">
                    <i class="bi bi-person"></i>
                  </div>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group position-relative has-icon-left mb-4">
                  <input
                    type="text"
                    class="form-control form-control-xl"
                    placeholder="Last name"
                    v-model.trim="reg.lastName"
                  />
                  <div class="form-control-icon">
                    <i class="bi bi-person"></i>
                  </div>
                </div>
              </div>
            </div>

            <div class="form-group position-relative has-icon-left mb-4">
              <input
                type="email"
                class="form-control form-control-xl"
                placeholder="Email"
                v-model.trim="reg.email"
              />
              <div class="form-control-icon">
                <i class="bi bi-envelope"></i>
              </div>
            </div>

            <div class="form-group position-relative has-icon-left mb-4">
              <input
                type="password"
                class="form-control form-control-xl"
                placeholder="Password (min. 8 characters)"
                v-model.trim="reg.password"
              />
              <div class="form-control-icon">
                <i class="bi bi-shield-lock"></i>
              </div>
            </div>

            <!-- Role selector -->
            <div class="form-group mb-4">
              <label class="text-gray-600 mb-2">Account role</label>
              <div class="d-flex gap-3">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    v-model="reg.role"
                    value="USER"
                    id="roleUser"
                  />
                  <label class="form-check-label" for="roleUser">
                    <i class="bi bi-person me-1"></i> User
                  </label>
                </div>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    v-model="reg.role"
                    value="ADMIN"
                    id="roleAdmin"
                  />
                  <label class="form-check-label" for="roleAdmin">
                    <i class="bi bi-shield-check me-1"></i> Admin
                  </label>
                </div>
              </div>
            </div>

            <button
              class="btn btn-primary btn-block btn-lg shadow-lg mt-2"
              type="submit"
              :disabled="loading"
            >
              <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
              {{ loading ? 'Creating account...' : 'Create account' }}
            </button>
          </form>

          <p class="mt-4 text-center">
            Already have an account?
            <RouterLink to="/login" class="fw-bold">Sign in</RouterLink>
          </p>
        </div>
      </div>

      <!-- Right side - decorative -->
      <div class="col-lg-7 d-none d-lg-block">
        <div id="auth-right"></div>
      </div>

    </div>
  </div>
</template>

<style scoped>
#auth {
  height: 100vh;
  overflow-x: hidden;
}

#auth #auth-right {
  background: url('../assets/images/bg/4853433.png'),
    linear-gradient(90deg, #2d499d, #3f5491);
  height: 100%;
}

#auth #auth-left {
  padding: 5rem 8rem;
}

#auth #auth-left .auth-title {
  font-size: 4rem;
  margin-bottom: 1rem;
}

#auth #auth-left .auth-subtitle {
  color: #a8aebb;
  font-size: 1.7rem;
  line-height: 2.5rem;
}

#auth #auth-left .auth-logo {
  margin-bottom: 7rem;
}

@media screen and (max-width: 767px) {
  #auth #auth-left { padding: 5rem; }
}

@media screen and (max-width: 576px) {
  #auth #auth-left { padding: 5rem 3rem; }
}
</style>