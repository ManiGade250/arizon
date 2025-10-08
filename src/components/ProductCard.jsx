import React from 'react'
import { Link } from 'react-router-dom'
import { useCartDispatch } from '../context/CartContext'

export default function ProductCard({ product }) {
  const dispatch = useCartDispatch()
  return (
    <div className="card">
      <Link to={`/products/${product.id}`}>
        <div className="card-image-wrap">
          <img src={product.image} alt={product.title} className="card-image" />
        </div>
        <div className="card-body">
          <h3 className="card-title">{product.title}</h3>
        </div>
      </Link>
      <div className="card-footer">
        <div className="price">₹{(product.price*82).toFixed(0)}</div>
        <button className="btn" onClick={() => dispatch({type:'ADD_ITEM',product})}>Add to Cart</button>
      </div>
    </div>
  )
}
