import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

const Service = () => {
  const navigate = useNavigate()

  return (
    <div>
      <h1 className='text-thin text-4xl mb-5' >Services</h1>
       <button
        onClick={() => navigate("/service/serviceDetails")} 
        className='bg-white text-black px-4 py-2'>More Details
        </button>
        <hr className='my-10'/>
        <Outlet/>
    </div>
  )
}

export default Service