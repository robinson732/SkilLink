import React from 'react'
import { useUser } from '../context/UserContext'

export default function Header() {
  const { user, logout } = useUser()

  return (
    <header className="app-header">
      <div className="container">
        <h1>SkillLink</h1>
        <div className="user-area">
          {user ? (
            <>
              <span>{user.email}</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <span>Not signed in</span>
          )}
        </div>
      </div>
    </header>
  )
}
