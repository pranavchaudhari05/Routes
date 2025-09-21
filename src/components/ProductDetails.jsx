import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'



const ProductDetails = () => {
    const navigate = useNavigate()
    const backHandler = () => {
        navigate("/Product")
    }

    // for reading parameters of child route from URL of our route
     const params = useParams()
     console.log(params)
    
  return (
    <div>
        <h1 className='text-thin text-4xl mb-5'>{params.name}</h1>
        <h2 className='text-2xl mb-5'>Product Details</h2>
        <button 
        onClick={backHandler} className='bg-white text-black px-4 py-2'>Go Back</button>
    </div>
  )
}

export default ProductDetails 