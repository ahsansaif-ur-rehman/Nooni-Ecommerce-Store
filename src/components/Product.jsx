import React from 'react'
import '../styling/product.css'
export default function Product({image,productName,quantity}) {
  return (
    <div>


         <div className="wraper">
        <div className="product">
            <img src={image} alt="" />

        </div>

        <div className="product-info">

            <h3>{productName}</h3>
            <p>{quantity} Products</p>
        </div>

        </div>
    </div>
  )
}
