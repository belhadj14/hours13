import React from 'react'
import { assets } from '../assets/assets'

const Home = () => {
  return (
    <div className=' bg-yellow-100 h-100 border'>
      <div>
        <h1 className=' fs-1'>Latest Arrivals</h1>
        <img className='w-50' src={assets.hero_img} alt="" srcset="" />
      </div>

    </div>
  )
}

export default Home