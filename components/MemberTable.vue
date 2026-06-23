<template>
  <div class="card grid">
    <div class="spaced">
      <h2>Daftar Anggota</h2>
      <div class="data-badge"><span class="muted">{{ items.length }} data</span></div>
    </div>
    <div style="overflow:auto;">
      <table class="table">
        <thead><tr><th>Nama</th><th>Lahir</th><th>Gender</th><th>Whatsapp</th><th>Kabupaten</th><th>Pekerjaan</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td>{{ item.fullName }}</td><td>{{ item.birthDate }}</td><td>{{ item.gender }}</td><td>{{ item.whatsapp }}</td><td>{{ item.originDistrict }}</td><td>{{ item.job }}</td>
            <td><button class="btn btn-danger" @click="confirmDelete(item.id)">Hapus</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ items: any[] }>()
const emit = defineEmits<{ (e: 'delete', id: string): void }>()

const confirmDelete = (id: string) => {
  if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
    emit('delete', id)
  }
}
</script>
