import { useEffect, useState } from 'react'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('http://127.0.0.1:8080/api/products/')
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  return (
    <div>
      <h1>SQLite se Data</h1>
      {products.map(p => (
        <h3 key={p.id}>{p.name} - Rs. {p.price}</h3>
      ))}
    </div>
  )
}

export default App
