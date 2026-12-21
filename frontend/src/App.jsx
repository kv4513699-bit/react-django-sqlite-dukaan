import { useEffect, useState } from 'react'

function App() {
  const [products, setProducts] = useState([])
  const [input, setInput] = useState({})

  const loadData = () => {
    fetch('http://127.0.0.1:8080/api/products/')
      .then(res => res.json())
      .then(data => setProducts(data))
  }

  useEffect(() => { loadData() }, [])

  const handleInput = (e) => {
    const name = e.target.name
    const value = e.target.value
    setInput({ ...input, [name]: value })
  }

  const handleSave = () => {
    fetch('http://127.0.0.1:8080/api/products/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: input.name, price: input.price })
    })
    .then(res => res.json())
    .then(() => {
      loadData()
      setInput({})
    })
  }

  return (
    <div>
      <h1>Meri Dukaan - Add Product</h1>
      Enter name: <input type="text" name="name" value={input.name || ""} onChange={handleInput} />
      <br />
      Enter price: <input type="text" name="price" value={input.price || ""} onChange={handleInput} />
      <br />
      <button onClick={handleSave}>Save!!</button>
      <hr />
      <h2>SQLite se data:[STRIPPED]
      {products.map(p => (
        <h3 key={p.id}>{p.name} - Rs. {p.price}</h3>
      ))}
    </div>
  )
}

export default App
