import React from 'react'
import { useDispatch } from 'react-redux'
import { add } from '../store/cartSlice'



function Products({product}) {
    
const dispatch = useDispatch()
    const addHandler = () => {
       dispatch(add(product))
    }
  return (
     <div className="product-card">
      <div className="image-container">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <span className="category">{product.category}</span>

        <h3>{product.title}</h3>

        <p className="description">
          {product.description.substring(0, 80)}...
        </p>

        <div className="rating">
          ⭐ {product.rating.rate} ({product.rating.count} Reviews)
        </div>

        <div className="bottom">
          <span className="price">${product.price}</span>

          <button onClick={addHandler}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default Products