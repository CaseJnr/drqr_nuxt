<script setup lang="ts">
const runtimeConfig = useRuntimeConfig()

const authorizeUrl = ref(runtimeConfig.public.mhrAuthorizeUrl)
const clientId = ref(runtimeConfig.public.mhrClientId)
const scope = ref(runtimeConfig.public.mhrScope)
const callbackUrl = ref(runtimeConfig.public.mhrCallbackPath)
const state = ref('')

function createState(): string {
  const prefix = runtimeConfig.public.mhrWebTestStatePrefix || 'webtest-'

  if (globalThis.crypto && 'randomUUID' in globalThis.crypto) {
    return `${prefix}${globalThis.crypto.randomUUID()}`
  }

  return `${prefix}${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function refreshState(): void {
  state.value = createState()
}

onMounted(() => {
 // callbackUrl.value = `${window.location.origin}${runtimeConfig.public.mhrCallbackPath}`
  refreshState()
})

const authorizationRequestUrl = computed(() => {
  if (!authorizeUrl.value || !clientId.value || !callbackUrl.value || !scope.value || !state.value) {
    return ''
  }

  const url = new URL(authorizeUrl.value)
  url.searchParams.set('response_type', 'code')
  url.searchParams.set('client_id', clientId.value)
  url.searchParams.set('redirect_uri', callbackUrl.value)
  url.searchParams.set('scope', scope.value)
  url.searchParams.set('state', state.value)

  return url.toString()
})

function startLogin(): void {
  if (!authorizationRequestUrl.value) {
    return
  }

  window.location.href = authorizationRequestUrl.value
}
</script>

<template>
  <main class="wrap">
    <h1>My Health Record Connection Test</h1>
    <p class="sub">
      Use this page to start the OAuth login flow and validate that callback handling works in the deployed Nuxt app.
    </p>

    <section class="card">
      <label>
        Authorize URL
        <input v-model="authorizeUrl" type="url" />
      </label>

      <label>
        Client ID
        <input v-model="clientId" type="text" />
      </label>

      <label>
        Scope
        <input v-model="scope" type="text" />
      </label>

      <label>
        Callback URL
        <input v-model="callbackUrl" type="url" />
      </label>

      <label>
        State
        <div class="inline-row">
          <input v-model="state" type="text" />
          <button type="button" class="secondary" @click="refreshState">Regenerate</button>
        </div>
      </label>

      <button type="button" class="primary" @click="startLogin" :disabled="!authorizationRequestUrl">
        Start My Health Record Login
      </button>
    </section>

    <section class="card">
      <h2>Generated Request URL</h2>
      <p v-if="authorizationRequestUrl" class="url">{{ authorizationRequestUrl }}</p>
      <p v-else class="warn">Complete all fields to generate the URL.</p>
    </section>
  </main>
</template>

<style scoped>
.wrap {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px;
  font-family: ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.sub {
  color: #475569;
  margin-bottom: 20px;
}

.card {
  border: 1px solid #d7dde7;
  border-radius: 12px;
  background: #ffffff;
  padding: 16px;
  margin-bottom: 16px;
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 12px;
}

input {
  width: 100%;
  margin-top: 6px;
  padding: 10px;
  border: 1px solid #c9d5e6;
  border-radius: 8px;
  font-size: 14px;
}

.inline-row {
  display: flex;
  gap: 8px;
}

.inline-row input {
  flex: 1;
}

button {
  border: 0;
  border-radius: 8px;
  padding: 10px 14px;
  font-weight: 700;
  cursor: pointer;
}

.primary {
  background: #0b63f3;
  color: #fff;
}

.primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.secondary {
  background: #e7eefc;
  color: #0f4eb8;
}

h2 {
  margin-top: 0;
}

.url {
  word-break: break-all;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
  font-size: 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 10px;
  border-radius: 8px;
}

.warn {
  color: #b45309;
}
</style>
