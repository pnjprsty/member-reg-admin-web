<template>
  <div class="container grid" style="max-width: 1100px;">
    <div class="header">
      <div>
        <h1>Tambah Anggota</h1>
        <div class="muted">Form input data anggota baru</div>
      </div>
    </div>

    <MemberForm ref="formRef" @submit="saveAndReset" />
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const { loadMembers, saveMember, auth } = useMemberList()
const formRef = ref<any>(null)

onMounted(async () => {
  if (!auth.token.value) return router.push('/login')
  await loadMembers()
})

const saveAndReset = async (payload: any) => {
  await saveMember(payload)
  formRef.value?.reset()
}

</script>
