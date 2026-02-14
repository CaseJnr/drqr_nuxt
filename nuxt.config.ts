export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  runtimeConfig: {
    mhrAppDeepLinkBase: process.env.MHR_APP_DEEP_LINK_BASE || 'drqr://oauth/myhealthrecord/callback',
    public: {
      mhrAuthorizeUrl:
        process.env.NUXT_PUBLIC_MHR_AUTHORIZE_URL ||
        'https://apinams.svt.gw.myhealthrecord.gov.au/api/oauth/v1/authorize/login',
      mhrClientId: process.env.NUXT_PUBLIC_MHR_CLIENT_ID || '',
      mhrScope: process.env.NUXT_PUBLIC_MHR_SCOPE || 'https://localhost:8090/pcehr',
      mhrCallbackPath: process.env.NUXT_PUBLIC_MHR_CALLBACK_PATH || '/oauth/myhealthrecord/callback',
      mhrWebTestStatePrefix: process.env.NUXT_PUBLIC_MHR_WEB_TEST_STATE_PREFIX || 'webtest-'
    }
  }
})
