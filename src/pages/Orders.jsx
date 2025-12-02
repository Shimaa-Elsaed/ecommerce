import React from 'react'
import { useContext } from 'react'
import { Shopcontext } from '../context/Shopcontext'
import Title from '../Components/Title'

const Orders = () => {
  const {products,currency}=useContext(Shopcontext)
  return (
    <div className='border-t pt-18'>
      <div className='text-2xl'>
        <Title text1={"MY"} text2={"ORDARS"}/>

      </div>
      <div className=''>
        {
          products.slice(1,4).map((item,index)=>(
 <div key={index} className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
<div className='flex items-center gap-6 text-sm'>
<img src={item.image[0]} alt=" " className='w-16 sm:w-20'/>
<div>
<p className='sm:text-base font-medium'>{item.name}</p>
<div className='flex items-center gap-3 mt-2 text-base text-gray'>
  <p className='text-lg'>
    {currency}{item.price}
  </p>
  <p>Quantity</p>
  <p>Size:M</p>
</div>
<p>Data:<span className='text-gray-500'></span></p>
 </div>
</div>
<div className='md:w-1/2 flex justify-between'>
<div className='flex items-center gap-2'>
  <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
  <p className='text-sm md:text-base'> Ready To Ship</p>
</div>
<button className='border px-4 py-2 text-sm font-medium rounded'>Transparent</button>
</div>
 </div>
          ))
        }
      </div>
            </div>


      
  )
}

export default Orders