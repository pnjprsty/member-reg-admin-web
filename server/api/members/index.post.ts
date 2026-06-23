export default defineEventHandler(async (event) => {
  const body = await readBody<any>(event)
  return { ok: true, source: 'localStorage', item: { id: crypto.randomUUID(), ...body } }
})
