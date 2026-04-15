import { useState } from 'react'
import Login from './Components/Pages/Login.jsx'
import Greeting from './Components/Pages/Greeting.jsx'
import './App.css'

function App() {
  const [username, setUsername] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleLogin = (nextUsername) => {
    setUsername(nextUsername)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setUsername('')
    setIsLoggedIn(false)
  }

  return (
    <main className="app-shell">
      <h1>Web Technology Lab - Exp 8</h1>

      <section className="auth-card">
        {isLoggedIn ? (
          <Greeting username={username} onLogout={handleLogout} />
        ) : (
          <Login onLogin={handleLogin} />
        )}
      </section>
    </main>
  )
}

export default App
