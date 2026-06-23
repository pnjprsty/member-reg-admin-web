export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: '2026-06-23',
  css: ['~/assets/main.css'],
  runtimeConfig: {
    mongoUri: process.env.MONGO_URI || '',
    mongoDb: process.env.MONGO_DB || 'admin_web',
    adminUser: process.env.ADMIN_USER || 'admin',
    adminPass: process.env.ADMIN_PASS || 'admin123',
    public: { appName: 'Admin Anggota' }
  }
})
