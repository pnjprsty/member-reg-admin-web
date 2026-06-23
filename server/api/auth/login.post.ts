export default defineEventHandler(async (event) => {
  const body = await readBody<{ username: string; password: string }>(event)
  const config = useRuntimeConfig()

  if (body.username === config.adminUser && body.password === config.adminPass) {
    return { ok: true, token: 'local-admin-token', user: { username: body.username, role: 'admin' } }
  }

  throw createError({ statusCode: 401, statusMessage: 'Login gagal' })
})
