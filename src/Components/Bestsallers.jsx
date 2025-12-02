import React, { useContext, useEffect, useState } from 'react'
import { Shopcontext } from '../context/Shopcontext'
import Productitem from './Productitem'
import Title from './Title'

const Bestsallers = () => {
  const { products } = useContext(Shopcontext)
  const [bestsaller, setBestsaller] = useState([])
//لbestseller دي بتاع المنتجات زات نفسها اللي موجوخه في json
useEffect(() => {
const bestproduct = products.filter((item) => item.bestseller)
  // نعمل فلترة للمنتجات ونخلي فقط المنتجات اللي لديها خاصية bestseller = true

  setBestsaller(bestproduct.slice(0, 5))
}, [products])


  return (
    <div className='my-10'>
      <div className='text-center text-3xl py-8'>
        <Title text1={"Best"} text2={"Saller"} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-8'>
        {bestsaller.map((item, index) => (
          <Productitem
            key={index}
            id={item._id}
            name={item.name}
            image={item.image}
            price={item.price}
          />
        ))}
      </div>
    </div>
  )
}

export default Bestsallers
