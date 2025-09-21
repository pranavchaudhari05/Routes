import React from 'react'
import { useNavigate } from 'react-router-dom'



const Product = () => {
//react hook for navigate the child route that is useNavigate()
const navigate =  useNavigate();  
const NavigateHandler = (name) => {
    navigate(`/Product/details/${name}`)
}
    

  return (
    <div>
      <h1 className='text-5xl font-thin mb-5'>Products</h1>
      <div className='mb-10'>
        <h1 className='text-3xl mb-3'>Product 1 </h1>
        <button
        onClick={() => NavigateHandler("Product 1")} 
        className='bg-white text-black px-4 py-2'>See Details
        </button>
      </div>
       <div className='mb-10'>
        <h1 className='text-3xl mb-3'>Product 2 </h1>
        <button 
        onClick={() => NavigateHandler("Product 2")}
        className='bg-white text-black px-4 py-2'>See Details
        </button>
      </div>
       <div className='mb-10' >
        <h1 className='text-3xl mb-3'>Product 3 </h1>
        <button 
        onClick={() => NavigateHandler("Product 3")}
        className='bg-white text-black px-4 py-2'>See Details
        </button>
      </div>
    </div>
  )
}

export default Product