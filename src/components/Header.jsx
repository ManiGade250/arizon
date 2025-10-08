import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartState } from '../context/CartContext'

export default function Header() {
  const state = useCartState()
  const count = Object.keys(state.items).length
  const navigate = useNavigate()
  return (
    <header className="header">
      <div className="header-inner container">
        <div className="brand" onClick={() => navigate('/products')}>Arizon Shop</div>
        <nav className="nav">
          <Link to="/products" className="nav-link">Products</Link>
        </nav>
        <Link to="/cart" className="cart-button">🛒<span className="cart-count">{count}</span></Link>
      </div>
    </header>
  )
}
