<script setup lang="ts">
const route = useRoute()

function pick(value: unknown): string {
  if (typeof value === 'string') {
    return value
  }

  if (Array.isArray(value) && typeof value[0] === 'string') {
    return value[0]
  }

  return ''
}

const resultItems = computed(() => {
  const keys = ['code', 'state', 'error', 'error_description', 'session_state']

  return keys.map((key) => ({
    key,
    value: pick(route.query[key])
  }))
})

const hasCode = computed(() => pick(route.query.code).length > 0)
const hasError = computed(() => pick(route.query.error).length > 0)
</script>

<template>
  <main class="wrap">
    <h1>My Health Record Callback Result</h1>

    <p v-if="hasCode" class="ok">Authorization code received.</p>
    <p v-else-if="hasError" class="err">OAuth callback returned an error.</p>
    <p v-else class="warn">No code or error parameter was found.</p>

    <section class="card">
      <h2>Callback Parameters</h2>
      <table>
        <tbody>
          <tr v-for="item in resultItems" :key="item.key">
            <th>{{ item.key }}</th>
            <td>{{ item.value || '-' }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="card">
      <NuxtLink to="/mhr-test">Run another test</NuxtLink>
    </section>
  </main>
</template>

<style scoped>
.wrap {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px;
  font-family: ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.card {
  border: 1px solid #d7dde7;
  border-radius: 12px;
  background: #ffffff;
  padding: 16px;
  margin-bottom: 16px;
}

.ok {
  color: #166534;
}

.err {
  color: #b91c1c;
}

.warn {
  color: #92400e;
}

h2 {
  margin-top: 0;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border-bottom: 1px solid #e2e8f0;
  text-align: left;
  vertical-align: top;
  padding: 10px 8px;
}

th {
  width: 180px;
  color: #334155;
  font-weight: 700;
}

td {
  word-break: break-all;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
}
</style>
