import React, { useState } from 'react'
import { assignRole } from '../api'

export default function RoleAssignForm() {
  const [projectId, setProjectId] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('contributor')
  const [msg, setMsg] = useState(null)

  async function onSubmit(e) {
    e.preventDefault()
    try {
      setMsg(null)
      await assignRole(projectId, { email, role })
      setMsg('Role assigned')
    } catch (err) {
      setMsg(err.message || 'Error')
    }
  }

  return (
    <form className="role-form" onSubmit={onSubmit}>
      <h3>Assign Role</h3>
      <label>
        Project ID
        <input value={projectId} onChange={(e) => setProjectId(e.target.value)} />
      </label>
      <label>
        User Email
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Role
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="contributor">Contributor</option>
          <option value="maintainer">Maintainer</option>
        </select>
      </label>
      <button type="submit">Assign</button>
      {msg && <div className="msg">{msg}</div>}
    </form>
  )
}
