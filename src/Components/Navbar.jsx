import React, { useContext, useState } from 'react'
import { assets } from '../assets/frontend_assets/assets'
import { NavLink ,Link } from 'react-router-dom'
import { Shopcontext } from '../context/Shopcontext'

const Navbar = () => {
  const [visible, setVisible] = useState(false)
  const{setShowSearch,getCartCount}=useContext(Shopcontext)

  return (
    <div>
      <div className='container mx-auto px-4 flex justify-between items-center font-extrabold py-5'>
     <Link to="/">
      <img src={assets.logo} className='w-36' alt='' />
     </Link>  

        <ul className='hidden sm:flex gap-5 text-sm text-gray-800'>
          <NavLink to="/" className="flex flex-col items-center">
            <p>Home</p>
            <hr className='w-2/4 border-none bg-gray-800' />
          </NavLink>

          <NavLink to="/collection" className="flex flex-col items-center">
            <p>Collection</p>
            <hr className='w-2/4 border-none bg-gray-800' />
          </NavLink>

          <NavLink to="/about" className="flex flex-col items-center">
            <p>About</p>
            <hr className='w-2/4 border-none bg-gray-800' />
          </NavLink>

          <NavLink to="/contact" className="flex flex-col items-center">
            <p>Contact</p>
            <hr className='w-2/4 border-none bg-gray-800' />
          </NavLink>
        </ul>

        <div className='flex items-center gap-4'>
          <img onClick={()=>setShowSearch(true)} className='w-5 cursor-pointer' src={assets.search_icon} alt='' />

          <div className='group relative'>
            <Link to="/login">
                        <img className='w-5 cursor-pointer' src={assets.profile_icon} alt='' />

            </Link>
            <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
              <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100'>
                <p className='cursor-pointer hover:text-black'>My profile</p>
                <p className='cursor-pointer hover:text-black'>Orders</p>
                <p className='cursor-pointer hover:text-black'>Logout</p>
              </div>
            </div>
          </div>

          <Link to="/cart" className='relative'>
            <img src={assets.cart_icon} className='w-5 min-w-5' alt='' />
            <p className='absolute right-[-5px] w-4 text-center bg-black text-white rounded-full text-[8px]'>{getCartCount()}</p>
          </Link>

          <img
            className='w-5 cursor-pointer block sm:hidden'
            src={assets.menu_icon}
            onClick={() => setVisible(true)}
            alt=''
          />
        </div>

        {/* sidebar menu small */}
        <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
          <div className='flex flex-col text-gray-700'>
            <div className='flex items-center gap-4 p-3' onClick={() => setVisible(false)}>
              <img src={assets.dropdown_icon} className='rotate-180 h-4' alt='' />
              <p>Back</p>
            </div>
<NavLink onClick={()=>setVisible(false)} className="py-5 pl-4 w-full border-b border-gray-700 block" to="/">Home</NavLink>
<NavLink onClick={()=>setVisible(false)} className="py-5 pl-4 w-full border-b border-gray-700 block" to="/collection">Collection</NavLink>
<NavLink onClick={()=>setVisible(false)} className="py-5 pl-4 w-full border-b border-gray-700 block" to="/about">About</NavLink>
<NavLink onClick={()=>setVisible(false)} className="py-5 pl-4 w-full border-b border-gray-700 block" to="/contact">Contact</NavLink>

        
          </div>
        </div>

      </div>
    </div>
  )
}

export default Navbar
