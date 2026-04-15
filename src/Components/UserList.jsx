import { useState, useEffect } from 'react'

function UserList() {
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        return response.json()
      })
      .then((data) => {
        setUsers(data)
        setIsLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setIsLoading(false)
      })
  }, [])

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleClear = () => {
    setSearchTerm('')
  }

  if (isLoading) return <p className="status-msg">Loading users...</p>

  if (error) return <p className="status-msg error">Error: {error}</p>

  return (
    <div className="user-list-container">
      <h1>User Directory</h1>

      {/* Filter Section */}
      <div className="filter-container">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="form-input search-input"
        />
        <button onClick={handleClear} className="btn-clear">
          Clear Filter
        </button>
      </div>

      <p className="results-count">Showing {filteredUsers.length} users</p>

      <div className="user-grid">
        {filteredUsers.length === 0 ? (
          <p className="no-results">No users match your search.</p>
        ) : (
          filteredUsers.map((user) => (
            <div key={user.id} className="user-card">
              <h2 className="user-name">{user.name}</h2>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Company:</strong> {user.company.name}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default UserList
