export async function api(path, {method='GET', body, headers={}, signal}={}) {
  const res = await fetch('/api/v1' + path, {
    method, signal, credentials:'include',
    headers: {...(body !== undefined ? {'Content-Type':'application/json'} : {}), ...headers},
    body: JSON.stringify(body)
  })
  if (res.status === 204) return null
  const result = await res.json()
  if (!res.ok) throw Object.assign(new Error(result.error?.code || 'API_ERROR'), result.error, {status:res.status})
  return result.data
}
