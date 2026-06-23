<template>
  <div class="container grid" style="max-width: 1200px;">
    <div class="header">
      <div>
        <h1>List Anggota</h1>
        <div class="muted">Total {{ items.length }} anggota tersimpan</div>
      </div>
    </div>

    <MemberTable :items="items" @delete="deleteMember" />
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const { items, loadMembers, deleteMember, auth } = useMemberList()

onMounted(async () => {
  if (!auth.token.value) return router.push('/login')
  await loadMembers()
})

</script>
