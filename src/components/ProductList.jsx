import React, { useEffect, useState } from 'react'
import { fetchAllProducts } from '../api/products'
import ProductCard from './ProductCard'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchAllProducts()
      .then(setProducts)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="center">Loading...</div>
  if (error) return <div className="center error">Error: {error}</div>

  return (
    <div>
      <h1 className="page-title">Products</h1>
      <div className="grid">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
