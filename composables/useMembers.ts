export const useMembers = () => {
  const storageKey = 'admin_members'

  const readLocal = () => {
    if (!import.meta.client) return []
    return JSON.parse(localStorage.getItem(storageKey) || '[]')
  }

  const writeLocal = (members: any[]) => {
    if (!import.meta.client) return
    localStorage.setItem(storageKey, JSON.stringify(members))
  }

  return { readLocal, writeLocal, storageKey }
}
