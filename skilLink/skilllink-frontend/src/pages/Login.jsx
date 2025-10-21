import React, { useState } from 'react'
import { useUser } from '../context/UserContext'
import { login as apiLogin } from '../api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [err, setErr] = useState(null)
  const { login } = useUser()

  async function onSubmit(e) {
    e.preventDefault()
    try {
      setErr(null)
      const user = await apiLogin(email)
      login(user)
    } catch (e) {
      setErr(e.message)
    }
  }

  return (
    <div className="login container">
      <h2>Sign in</h2>
      <form onSubmit={onSubmit}>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <button type="submit">Sign in</button>
        {err && <div className="error">{err}</div>}
      </form>
    </div>
  )
}
