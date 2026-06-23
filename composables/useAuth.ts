export const useAuth = () => {
  const token = useState<string | null>('auth-token', () => null)
  const user = useState<any | null>('auth-user', () => null)

  const loadFromStorage = () => {
    if (!import.meta.client) return
    token.value = localStorage.getItem('admin_token')
    const raw = localStorage.getItem('admin_user')
    user.value = raw ? JSON.parse(raw) : null
  }

  const setSession = (nextToken: string, nextUser: any) => {
    token.value = nextToken
    user.value = nextUser
    if (import.meta.client) {
      localStorage.setItem('admin_token', nextToken)
      localStorage.setItem('admin_user', JSON.stringify(nextUser))
    }
  }

  const clearSession = () => {
    token.value = null
    user.value = null
    if (import.meta.client) {
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_user')
    }
  }

  return { token, user, loadFromStorage, setSession, clearSession }
}
