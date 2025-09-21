import React from 'react'
import { useNavigate } from 'react-router-dom'


const ServiceDetails = () => {
   const navigate = useNavigate()
   
   
  return (
    <div>
        <h1 className='text-thin text-4xl mb-5'>More services</h1>
        <h2 className='text-2xl mb-5'>choose us</h2>
        <button onClick={() => navigate("/service") } className='bg-white text-black px-4 py-2'>Go back</button>
    </div>
  )
}

export default ServiceDetails 