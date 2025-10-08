import React from 'react'
import { useCartState, useCartDispatch } from '../context/CartContext'
import { Link } from 'react-router-dom'

export default function CartPage() {
  const { items } = useCartState()
  const dispatch = useCartDispatch()
  const entries = Object.values(items)
  if (entries.length === 0) return <div className="center"><h2>Cart empty</h2><Link to="/products" className="btn">Shop</Link></div>
  const total = entries.reduce((s,i)=>s+i.product.price*i.quantity,0)
  return (
    <div>
      <h1 className="page-title">Your Cart</h1>
      <div className="cart-list">
        {entries.map(it=>(
          <div className="cart-item" key={it.product.id}>
            <img src={it.product.image} className="cart-item-image"/>
            <div className="cart-item-body">
              <h3>{it.product.title}</h3>
              <div className="cart-controls">
                <button onClick={()=>dispatch({type:'DECREASE',id:it.product.id})}>-</button>
                <span>{it.quantity}</span>
                <button onClick={()=>dispatch({type:'INCREASE',id:it.product.id})}>+</button>
                <button className="remove" onClick={()=>dispatch({type:'REMOVE',id:it.product.id})}>Delete</button>
              </div>
            </div>
            <div className="cart-item-price">₹{(it.product.price*82*it.quantity).toFixed(0)}</div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <div>Total: ₹{(total*82).toFixed(0)}</div>
        <button className="btn">Checkout</button>
      </div>
    </div>
  )
}
