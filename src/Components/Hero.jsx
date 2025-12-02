import React from 'react'
import { assets } from '../assets/frontend_assets/assets'

const Hero = () => {
  return (
    <div className='mt-14'>  {/* ينزل لتحت شوية */}
      
      <div className='container mx-auto px-4 border border-gray-400 rounded-xl shadow-lg py-10 flex flex-col sm:flex-row items-center justify-between'>
        
        {/* RIGHT TEXT SECTION */}
        <div className='w-full sm:w-1/2 flex justify-center items-center py-10 sm:py-0'>
          <div className='text-[#414141] text-center sm:text-left'>
            
            <div className='flex items-center gap-2 justify-center sm:justify-start'>
              <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
              <p className='font-medium text-sm md:text-base'>OUR BESTSELLERS</p>
            </div>

            <h1 className='text-3xl sm:py-3 lg:text-5xl font-bold'>Latest Arrivals</h1>

            <div className='flex items-center gap-2 justify-center sm:justify-start'>
              <p className='font-semibold text-sm md:text-base'>TRENDY COLLECTIONS</p>
              <p className='w-8 md:w-11 h-[1px] bg-[#414141]'></p>
            </div>

          </div>
        </div>

        {/* LEFT IMAGE SECTION */}
        <div className='w-full sm:w-1/2 flex justify-center'>
          <img className='w-full max-w-[450px]' src={assets.hero_img} alt=''/>
        </div>

      </div>
    </div>
  )
}

export default Hero
