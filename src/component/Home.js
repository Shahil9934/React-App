import React, { useEffect, useState } from 'react'
import Products from './Products'

function Home() {
    const [getProducts, setProducts] = useState([])

    useEffect(() => {
     fetchProducts()
    },[])

    const fetchProducts = async() => {
        const res = await fetch('https://fakestoreapi.com/products')
        const jresp = await res.json()
        setProducts(jresp)
        //console.log(jresp)
    }
  return (
    <div className="products-container">
        {getProducts.map((product) => (
           <Products key={product.id} product={product} />
        ))}
        
    </div>
  )
}

export default Home