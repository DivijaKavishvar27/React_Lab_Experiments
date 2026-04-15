import { useState } from 'react'
import './App.css'

const initialItems = [
  { id: 'pen', name: 'Pen' },
  { id: 'diary', name: 'Diary' },
]

function App() {
  const [items, setItems] = useState(initialItems)
  const [itemName, setItemName] = useState('')

  const addItem = (event) => {
    event.preventDefault()

    const nextItem = itemName.trim()
    if (!nextItem) {
      return
    }

    setItems((currentItems) => [
      ...currentItems,
      { id: `${nextItem.toLowerCase()}-${Date.now()}`, name: nextItem },
    ])
    setItemName('')
  }

  const removeItem = (itemId) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== itemId))
  }

  const emptyCart = () => {
    setItems([])
  }

  return (
    <main className="app-shell cart-app">
      <h1>Web Tech Lab - Exp 10</h1>

      <section className="summary-card">
        <p>
          Total Items in Cart: <strong>{items.length}</strong>
        </p>
        <button type="button" className="outline-button" onClick={emptyCart}>
          Empty Cart
        </button>
      </section>

      <section className="items-card">
        <form className="item-form" onSubmit={addItem}>
          <input
            type="text"
            value={itemName}
            onChange={(event) => setItemName(event.target.value)}
            placeholder="Enter item name..."
            aria-label="Item name"
          />
          <button type="submit">Add Item</button>
        </form>

        <ul className="cart-list" aria-label="Cart items">
          {items.length === 0 ? (
            <li className="empty-state">Your cart is empty.</li>
          ) : (
            items.map((item) => (
              <li key={item.id} className="cart-list-item">
                <span>{item.name}</span>
                <button type="button" className="remove-button" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  )
}

export default App
