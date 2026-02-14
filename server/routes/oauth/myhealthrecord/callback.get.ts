import { defineEventHandler, getQuery, getRequestURL, sendRedirect } from 'h3'

const CALLBACK_KEYS = ['code', 'state', 'error', 'error_description', 'session_state'] as const

function getSingleQueryValue(value: unknown): string | undefined {
  if (typeof value === 'string' && value.length > 0) {
    return value
  }

  if (Array.isArray(value) && typeof value[0] === 'string' && value[0].length > 0) {
    return value[0]
  }

  return undefined
}

function collectCallbackParams(query: Record<string, unknown>): URLSearchParams {
  const params = new URLSearchParams()

  for (const key of CALLBACK_KEYS) {
    const value = getSingleQueryValue(query[key])
    if (value) {
      params.set(key, value)
    }
  }

  if (!params.has('code') && !params.has('error')) {
    params.set('error', 'invalid_callback')
    params.set('error_description', 'Missing code or error query parameters')
  }

  return params
}

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const runtimeConfig = useRuntimeConfig(event)
  const callbackParams = collectCallbackParams(query)

  const state = callbackParams.get('state')
  const webTestPrefix = runtimeConfig.public.mhrWebTestStatePrefix || 'webtest-'

  if (state?.startsWith(webTestPrefix)) {
    const requestUrl = getRequestURL(event)
    const webResultUrl = new URL('/mhr-test/result', requestUrl.origin)

    for (const [key, value] of callbackParams.entries()) {
      webResultUrl.searchParams.set(key, value)
    }

    return sendRedirect(event, webResultUrl.toString(), 302)
  }

  const deepLinkBase = runtimeConfig.mhrAppDeepLinkBase || 'drqr://oauth/myhealthrecord/callback'
  const deepLink = new URL(deepLinkBase)

  for (const [key, value] of callbackParams.entries()) {
    deepLink.searchParams.set(key, value)
  }

  return sendRedirect(event, deepLink.toString(), 302)
})
