<template>
  <div class="login-wrapper">
    <div class="login-container">
      <div class="card grid">
        <div class="login-header">
          <h1>Admin</h1>
          <h2>Login</h2>
        </div>
        <form class="grid" @submit.prevent="login">
          <input v-model="username" class="input" placeholder="Username" />
          <input v-model="password" class="input" type="password" placeholder="Password" />
          <button class="btn btn-primary" type="submit">Masuk</button>
        </form>
        <p class="login-note">Default: admin / admin123. Ganti via env `ADMIN_USER` dan `ADMIN_PASS`.</p>
        <p v-if="error" class="error-msg">{{ error }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'blank', middleware: [] })

const username = ref('')
const password = ref('')
const error = ref('')
const auth = useAuth()
const router = useRouter()

const login = async () => {
  error.value = ''
  try {
    const res = await $fetch('/api/auth/login', { method: 'POST', body: { username: username.value, password: password.value } })
    auth.setSession(res.token, res.user)
    await router.push('/')
  } catch {
    error.value = 'Login gagal'
  }
}
</script>
