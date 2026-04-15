import { useState } from 'react'

function Login({ onLogin }) {
  const [username, setUsername] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedUsername = username.trim()
    if (!trimmedUsername) {
      return
    }

    onLogin(trimmedUsername)
    setUsername('')
  }

  return (
    <form className="login-panel" onSubmit={handleSubmit}>
      <h2>Sign In</h2>

      <label htmlFor="username-input">Username:</label>
      <input
        id="username-input"
        type="text"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        autoComplete="username"
        placeholder="Enter your name"
      />

      <button type="submit">Log In</button>
    </form>
  )
}

export default Login