import React, { useContext, useEffect, useState } from 'react';
import { Shopcontext } from '../context/Shopcontext';
import Title from './Title';
import Productitem from './Productitem';

const LatestCollection = () => {
  const { products } = useContext(Shopcontext);
  const[latestproduct,setLatestproduct]=useState([]);// حالة لتخزين آخر المنتجات (أحدث 10 منتجات)

  useEffect(()=>{
      setLatestproduct(products.slice(0,10));
        // عند أول تحميل للصفحة نأخذ أول 10 منتجات فقط
  },[])
// [] معناها أن الـ useEffect هيتنفذ مرة واحدة فقط عند تحميل الكومبوننت
  return (
    <div className='my-10'>
      
      {/* عنوان القسم */}
      <div className='text-center py-8 text-3xl'>
        <Title text1={"LATEST"} text2={"COLLECTIONS"} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consectetur commodi dolorem nobis omnis consequuntur. Iure nulla illo placeat veniam! Possimus facere nesciunt debitis aperiam expedita quaerat eius quam voluptates maiores!
        </p>
      </div>
      {/* products*/}
      <div className='grid grid-cols-2 sm:grid-cols-3 md: grid-cols-4 lg:grid-cols-5 gap-6'>
{latestproduct.map((item,index)=>(
    <Productitem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
))}
      </div>

    

    </div>
  );
}

export default LatestCollection;
