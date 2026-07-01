import React from 'react'
import { useParams,Link } from 'react-router-dom'
import { useState,useEffect } from 'react'

import '../styling/singleproduct.css'
export default function SingleProduct() {

    const param = useParams()

    console.log(param)


     const { id } = useParams()


         const [singleItem, setSingleItem] = useState({})

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((response) => response.json())
            .then((data) => setSingleItem(data))
    }, [])

    console.log(singleItem);


  return (
    <div>
       <h1 className='textt'>Your Product</h1>
        <div className="parent">
       <div className="product-card">
        <h3>{singleItem.title}</h3>
       <img src={singleItem.image} alt="" />
        <button><Link style={{color:'black', textDecoration:'none'}} to={'/'}>GO Back</Link></button>


    </div>
    </div>
    </div>
  )
}
