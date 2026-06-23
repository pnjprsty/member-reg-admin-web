<template>
  <form class="card grid" @submit.prevent="submit">
    <div class="spaced section-head">
      <h2>Tambah Anggota</h2>
    </div>
    <div class="grid grid-2">
      <label>Nama Lengkap<input v-model="form.fullName" class="input" required /></label>
      <label>Tgl Lahir dd/mm/yyyy<input v-model="form.birthDate" class="input" type="date" required /></label>
      <label>Jenis Kelamin<select v-model="form.gender" class="select" required><option value="">Pilih</option><option>Laki-laki</option><option>Perempuan</option></select></label>
      <label>Nomor Whatsapp<input v-model="form.whatsapp" class="input" type="tel" inputmode="numeric" placeholder="62812345678" @input="sanitizeWhatsapp" required /></label>
      <label>Kabupaten Asal<input v-model="form.originDistrict" class="input" required /></label>
      <label>Pekerjaan<input v-model="form.job" class="input" required /></label>
      <label class="grid" style="grid-column: 1 / -1;">Alamat Asal<textarea v-model="form.originAddress" class="textarea" required /></label>
      <label class="grid" style="grid-column: 1 / -1;">Alamat di Kota Saat Ini<textarea v-model="form.currentCityAddress" class="textarea" required /></label>
    </div>
    <div class="row">
      <button class="btn btn-primary" type="submit">Save</button>
      <button class="btn btn-secondary" type="button" @click="reset">Reset</button>
    </div>
  </form>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e: 'submit', value: any): void }>()
const form = reactive({ fullName: '', birthDate: '', gender: '', whatsapp: '', originDistrict: '', job: '', originAddress: '', currentCityAddress: '' })

const sanitizeWhatsapp = () => {
  form.whatsapp = form.whatsapp.replace(/[^\d]/g, '')
}

const submit = () => emit('submit', { ...form })
const reset = () => Object.assign(form, { fullName: '', birthDate: '', gender: '', whatsapp: '', originDistrict: '', job: '', originAddress: '', currentCityAddress: '' })
defineExpose({ reset })
</script>
