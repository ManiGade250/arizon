import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProductById } from '../api/products'
import { useCartDispatch } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const dispatch = useCartDispatch()

  useEffect(() => { fetchProductById(id).then(setProduct) }, [id])

  if (!product) return <div className="center">Loading...</div>
  return (
    <div className="detail">
      <div className="detail-image">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="detail-info">
        <h2>{product.title}</h2>
        <p className="desc">{product.description}</p>
        <div className="detail-actions">
          <div className="price big">₹{(product.price*82).toFixed(0)}</div>
          <button className="btn" onClick={() => dispatch({type:'ADD_ITEM',product})}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}
