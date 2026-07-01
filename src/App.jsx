import React from 'react'
import Navbar from './components/Navbar'
import Herosection from './components/Herosection'
import ShopSection from './components/ShopSection'
import SalesSection from './components/SalesSection'
import ProductCards from './components/ProductCards'
import HeroBanner from './components/HeroBanner'
import ContactSection from './components/ContactSection'
import { Route, Routes } from 'react-router-dom'
import SingleProduct from './components/SingleProduct'

export default function App() {
  return (
    <div>
<Navbar/>
     <Routes>

      <Route path='/' element={
<>
  
      <Herosection/>
      <ShopSection/>
      <SalesSection/> 
      <ProductCards/>
      <HeroBanner/>
      <ContactSection/>


</>



      }/>
    
 <Route path='/product-card' element={<ProductCards/>}/>

 <Route path='/singleproduct/:id' element={<SingleProduct/>}/>
      </Routes>
    </div>
  )
}
