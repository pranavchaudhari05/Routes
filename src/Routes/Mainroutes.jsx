import React from 'react'
import { Route , Routes } from 'react-router-dom'
import Home from '../components/Home'
import Service from '../components/Service'
import Product from '../components/Product'
import About from '../components/About'
import ProductDetails from '../components/ProductDetails'
import ServiceDetails from '../components/ServiceDetails'


const Mainroutes = () => {
  return (
    <div
    ><Routes>

        <Route path="/" element={<Home />}/>

        <Route path="/Product" element={<Product />} />
        <Route path="/Product/details/:name" element={<ProductDetails />} />

        <Route path="/service" element={<Service />}>
            <Route path="/service/serviceDetails" element={<ServiceDetails />} />
        </Route>
        

        <Route path="/about" element={<About />} />

      </Routes>
    </div>
  )
}

export default Mainroutes