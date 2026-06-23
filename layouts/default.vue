<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">A</div>
      <div>
          <div class="brand-title">Admin</div>
          <div class="brand-subtitle">Panel pengelolaan</div>
        </div>
      </div>

      <nav class="nav">
        <NuxtLink class="nav-link" to="/anggota/tambah">Tambah Anggota</NuxtLink>
        <NuxtLink class="nav-link" to="/anggota">List Anggota</NuxtLink>
      </nav>

      <div class="sidebar-footer">
        <button class="btn btn-secondary" @click="logout" style="width: 100%;">Logout</button>
      </div>
    </aside>

    <main class="main-content">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const auth = useAuth()

const logout = async () => {
  auth.clearSession()
  await router.push('/login')
}
</script>
