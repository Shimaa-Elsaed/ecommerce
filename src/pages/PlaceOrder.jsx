
import React, { useContext, useState } from 'react';
import Title from '../Components/Title';
import CartTotal from '../Components/CartTotal';
import { assets } from '../assets/frontend_assets/assets';
import { Shopcontext } from '../context/Shopcontext';

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");
  const { navigate } = useContext(Shopcontext);

  return (
    <div className='flex flex-col sm:flex-row justify-between gap-6 pt-5 sm:pt-14 min-h-[80vh] border-t px-4 sm:px-10'>
      
      {/* Delivery Info */}
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={"DELIVERY"} text2={"INFORMATION"}/>
        </div>
        <div className='flex gap-3'>
          <input className='border border-gray-300 rounded py-2 px-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400' type='text' placeholder='First Name'/>
          <input className='border border-gray-300 rounded py-2 px-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400' type='text' placeholder='Last Name'/>
        </div>
        <input className='border border-gray-300 rounded py-2 px-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400' type='email' placeholder='Email'/>
        <input className='border border-gray-300 rounded py-2 px-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400' type='text' placeholder='Street'/>
        <div className='flex gap-3'>
          <input className='border border-gray-300 rounded py-2 px-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400' type='text' placeholder='City'/>
          <input className='border border-gray-300 rounded py-2 px-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400' type='text' placeholder='State'/>
        </div>
        <div className='flex gap-3'>
          <input className='border border-gray-300 rounded py-2 px-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400' type='number' placeholder='Zipcode'/>
          <input className='border border-gray-300 rounded py-2 px-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400' type='text' placeholder='Country'/>
        </div>
      </div>

      {/* Order Summary + Payment */}
      <div className='mt-8 w-full sm:w-[400px] flex flex-col gap-6'>
        <CartTotal/>

        <div>
          <Title text1={"PAYMENT"} text2={"METHOD"}/>
          <div className='flex flex-col lg:flex-row gap-3 mt-4'>
            
            {/* Stripe */}
            <div
              onClick={() => setMethod("stripe")}
              className={`flex items-center gap-3 border p-3 cursor-pointer rounded-lg transition hover:shadow-md ${method==="stripe"?"border-orange-400":""}`}
            >
              <p className={`w-4 h-4 border rounded-full ${method==="stripe"?"bg-orange-400":""}`}></p>
              <img src={assets.stripe_logo} alt="Stripe" className='h-6'/>
              <span className='hidden lg:block text-sm font-medium'></span>
            </div>

            {/* Razorpay */}
            <div
              onClick={() => setMethod("razorpay")}
              className={`flex items-center gap-3 border p-3 cursor-pointer rounded-lg transition hover:shadow-md ${method==="razorpay"?"border-orange-400":""}`}
            >
              <p className={`w-4 h-4 border rounded-full ${method==="razorpay"?"bg-orange-400":""}`}></p>
              <img src={assets.razorpay_logo} alt="Razorpay" className='h-6'/>
              <span className='hidden lg:block text-sm font-medium'></span>
            </div>

            {/* Cash on Delivery */}
            <div
              onClick={() => setMethod("cod")}
              className={`flex items-center gap-3 border p-3 cursor-pointer rounded-lg transition hover:shadow-md ${method==="cod"?"border-orange-400":""}`}
            >
              <p className={`w-4 h-4 border rounded-full ${method==="cod"?"bg-orange-400":""}`}></p>
              <span className='text-gray-600 text-sm font-medium'>Cash on Delivery</span>
            </div>
          </div>

          {/* Place Order Button */}
          <div className="w-full text-end mt-6">
            <button
              onClick={() => navigate("/orders")}
              className='bg-black text-white px-8 sm:px-16 py-3 text-sm rounded-lg hover:bg-gray-800 transition'
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;





















