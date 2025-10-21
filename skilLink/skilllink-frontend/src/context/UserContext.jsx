import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sl_user'))
    } catch (e) {
      return null
    }
  })

  useEffect(() => {
    localStorage.setItem('sl_user', JSON.stringify(user))
  }, [user])

  const login = (u) => setUser(u)
  const logout = () => setUser(null)

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => useContext(UserContext)
