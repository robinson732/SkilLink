import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import { useUser } from './context/UserContext'

export default function App() {
  const { user } = useUser()

  return (
    <div className="app-root">
      <Header />
      <main>
        {user ? <Dashboard /> : <Login />}
      </main>
      <Footer />
    </div>
  )
}
