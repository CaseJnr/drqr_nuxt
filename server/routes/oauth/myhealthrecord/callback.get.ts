import { defineEventHandler, getQuery, sendRedirect } from 'h3'

const CALLBACK_KEYS = [
  'code',
  'state',
  'error',
  'error_description',
  'session_state'
] as const

function getSingleQueryValue(value: unknown): string | undefined {
  if (typeof value === 'string' && value.length > 0) {
    return value
  }
  if (Array.isArray(value) && typeof value[0] === 'string' && value[0].length > 0) {
    return value[0]
  }
  return undefined
}

export default defineEventHandler((event) => {

  console.log("call back called");


  const query = getQuery(event)
  const runtimeConfig = useRuntimeConfig(event)

  console.log("query", query);
  console.log("runtimeConfig", runtimeConfig);

  const deepLinkBase = runtimeConfig.mhrAppDeepLinkBase || 'drqr://oauth/myhealthrecord/callback'
  const deepLink = new URL(deepLinkBase)

  for (const key of CALLBACK_KEYS) {
    const value = getSingleQueryValue(query[key])
    if (value) {
      deepLink.searchParams.set(key, value)
    }
  }

  if (!deepLink.searchParams.has('code') && !deepLink.searchParams.has('error')) {
    deepLink.searchParams.set('error', 'invalid_callback')
    deepLink.searchParams.set('error_description', 'Missing code or error query parameters')
  }
  return '<h1>Hello There</h1>';
  //return sendRedirect(event, deepLink.toString(), 302)
})
