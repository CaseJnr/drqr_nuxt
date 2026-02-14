export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  runtimeConfig: {
    mhrAppDeepLinkBase: process.env.MHR_APP_DEEP_LINK_BASE || 'drqr://oauth/myhealthrecord/callback'
  }
})
