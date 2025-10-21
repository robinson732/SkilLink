const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

export async function fetchProjects() {
  const res = await fetch(`${API_BASE}/projects`)
  if (!res.ok) throw new Error('Failed fetching projects')
  return res.json()
}

export async function assignRole(projectId, payload) {
  const res = await fetch(`${API_BASE}/projects/${projectId}/assign`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed assigning role')
  return res.json()
}

export async function login(email) {
  const res = await fetch(`${API_BASE}/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  })
  if (!res.ok) throw new Error('Login failed')
  return res.json()
}
