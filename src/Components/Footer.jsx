import React from 'react'
import { assets } from '../assets/frontend_assets/assets'

const Footer = () => {
  return (
<div className='container mx-auto px-10 md:px-20 flex flex-col sm:grid sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div >
            <img src={assets.logo} className='mb-5 w-32'alt=''/>
            <p className='w-full md:w-2/3 text-gray-600'>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quam, nobis nam! Accusantium fugiat dolorem error fugit. Iure pariatur ab molestias vel omnis qui deserunt, quo incidunt? Laborum tenetur placeat eaque?

            </p>


        </div>
        <div>
            <p className='text-xl font-medium mb-5'>Compony</p>
            <ul className="flex flex-col gap-1 text-gray-600">

                <li>Home</li>
                <li>About</li>
                <li>Delivrey</li>
                <li>Privacy Policy</li>

            </ul>


        </div>
        <div>
            <p className='text-xl font-medium mb-5'>GET IN LOCK</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+1-322-323-2-42</li>
                <li>
                    Contact@forevery.com
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Footer