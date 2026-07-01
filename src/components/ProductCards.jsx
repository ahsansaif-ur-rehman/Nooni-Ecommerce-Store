import React, { useEffect, useState } from 'react'
import '../styling/productCards.css'
import { Link } from 'react-router-dom'
export default function ProductCards() {

  const [product,setProduct] = useState([])

useEffect(()=>{
fetch("https://fakestoreapi.com/products").then((res)=> res.json()).then((data)=>{
  console.log(data)
setProduct(data)
})

  
},[])

  return (
<section className='ProductCards'>

  {product.map((product)=>(
    <div className='card' key={product.id}>
       <img src={product.image} alt={product.name} />
        <h3>{product.title}</h3>
        <p>{product.price}</p>
        <br />

        <button className='btn-detail'><Link className='details'  to={`/singleproduct/${product.id}`}>View Details</Link></button>
         

    </div>
  ))}

</section>
  )
}
