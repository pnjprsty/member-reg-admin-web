export const useMemberList = () => {
  const auth = useAuth()
  const { readLocal, writeLocal } = useMembers()
  const items = ref<any[]>([])
  const source = ref<'mongo' | 'localStorage'>('localStorage')

  const loadMembers = async () => {
    try {
      const res = await $fetch('/api/members')
      source.value = res.source
      items.value = res.source === 'mongo' ? res.items : readLocal()
    } catch {
      source.value = 'localStorage'
      items.value = readLocal()
    }
  }

  const saveMember = async (payload: any) => {
    const member = { id: crypto.randomUUID(), ...payload }
    if (source.value === 'mongo') {
      await $fetch('/api/members', { method: 'POST', body: payload })
      await loadMembers()
    } else {
      const next = [member, ...readLocal()]
      writeLocal(next)
      items.value = next
    }
  }

  const deleteMember = async (id: string) => {
    if (source.value === 'mongo') {
      await $fetch(`/api/members/${id}`, { method: 'DELETE' })
      await loadMembers()
    } else {
      const next = readLocal().filter((item: any) => item.id !== id)
      writeLocal(next)
      items.value = next
    }
  }

  return { auth, items, source, loadMembers, saveMember, deleteMember }
}
