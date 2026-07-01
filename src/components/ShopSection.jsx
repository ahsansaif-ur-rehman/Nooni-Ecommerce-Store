import React from 'react'
import '../styling/shopsec.css'
import Product from './Product'
export default function ShopSection() {


    const info = [{
        image:'/images/classic-chair.jpg',
        productName:'chair',
        quantity:'12'
    },{
        image:'/images/classic-two.jpg',
      productName:'Table',
        quantity:'5'  
    },{
        image:'/images/classic-three.jpg',
        productName:'Bed',
        quantity:'7'
    },{
        image:'/images/classic-four.jpg',
        productName:'Lamp',
        quantity:'7'
    }]
  return (
    <section className='shop-sec'>
        <h1>
            Shop By Category
        </h1>

       <div className="products-cont">
{info.map((ele,idx)=>(
<Product key={idx} image={ele.image} productName={ele.productName} quantity={ele.quantity}/>
))}
        
       </div>
    </section>
  )
}
