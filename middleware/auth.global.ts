export default defineNuxtRouteMiddleware((to) => {
  const auth = useAuth()
  if (process.server) return
  if (to.path !== '/login' && !auth.token.value) return navigateTo('/login')
  if (to.path === '/login' && auth.token.value) return navigateTo('/')
})
