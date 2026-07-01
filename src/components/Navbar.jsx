import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import '../styling/navbar.css'
export default function Navbar() {
  const [isOpen,setIsOpen] = useState(false)
  return (
    <nav>

      <div className="nav-cont">
     <div className="icons">
      <button className='menu-btn' onClick={()=>setIsOpen(!isOpen)}><i class="fa-solid fa-bars"></i></button>
        



        

      {/* overlay — click to close */}
      {isOpen && <div className="overlay" onClick={() => setIsOpen(false)}></div>}

      

      {/* sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
      <ul>
        <li><Link className='link' to={'/'}>Home </Link></li>
        <li>About</li>
        <li> <Link className='link' to={'/product-card'}>Product</Link></li>
      </ul>
      </div>

    
  <i class="fa-solid fa-magnifying-glass"></i>
     </div>


     <div className="brand-name">
      <h1>
        noon'i
      </h1>
     </div>

     <div className='shoping-icon'>
         <i class="fa-solid fa-user"></i>
         <i class="fa-regular fa-heart"></i>
         <i class="fa-solid fa-cart-shopping"></i>
     </div>


     </div>
    </nav>
  )
}
