function Greeting({ username, onLogout }) {
  return (
    <div className="greeting-panel">
      <h2>
        Hello there, {username}! <span aria-hidden="true">👋</span>
      </h2>
      <p>You have successfully logged in.</p>
      <button type="button" onClick={onLogout}>
        Log Out
      </button>
    </div>
  )
}

export default Greeting