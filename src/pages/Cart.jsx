

import React, { useContext, useEffect, useState } from 'react';
import { Shopcontext } from '../context/Shopcontext';
import Title from '../Components/Title';
import CartTotal from '../Components/CartTotal';
import { assets } from '../assets/frontend_assets/assets';

const Cart = () => {
  const { products, currency, cartItem, updataQuanity, navigate } = useContext(Shopcontext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const tempData = [];
    for (const items in cartItem) {
      for (const item in cartItem[items]) {
        if (cartItem[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItem[items][item],
          });
        }
      }
    }
    setCartData(tempData);
  }, [cartItem]);

  return (
    <div className='px-4 sm:px-10 py-10 border-t'>
      <div className='text-2xl mb-6'>
        <Title text1={"YOUR"} text2={"CART"} />
      </div>

      {cartData.length === 0 ? (
        <p className='text-gray-500'>Your cart is empty.</p>
      ) : (
        <div className='flex flex-col gap-6'>
          {cartData.map((item, index) => {
            const productData = products.find((product) => product._id === item._id);
            if (!productData) return null;

            return (
              <div
                key={index}
                className='grid grid-cols-[80px_1fr_80px] sm:grid-cols-[100px_1fr_80px] gap-4 items-center border-b py-4'
              >
                {/* Product Image */}
                <img
                  className='w-full h-auto object-cover rounded'
                  src={productData.image[0]}
                  alt={productData.name}
                />

                {/* Product Info */}
                <div className='flex flex-col gap-2'>
                  <p className='font-medium'>{productData.name}</p>
                  <p className='text-sm text-gray-600'>
                    Size: <span className='font-medium'>{item.size}</span>
                  </p>
                  <p className='text-sm text-gray-600'>
                    Price: <span className='font-medium'>{currency}{productData.price}</span>
                  </p>

                  {/* Quantity input */}
                  <input
                    type='number'
                    min={1}
                    value={item.quantity}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val > 0) updataQuanity(item._id, item.size, val);
                    }}
                    className='border w-20 px-2 py-1 rounded mt-1'
                  />
                </div>

                {/* Delete Button */}
                <div className='flex justify-end'>
                  <img
                    onClick={() => updataQuanity(item._id, item.size, 0)}
                    src={assets.bin_icon}
                    alt='Delete'
                    className='w-6 h-6 cursor-pointer hover:opacity-70'
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Cart Total and Proceed */}
      <div className='mt-8 flex flex-col items-end'>
        <div className='w-full sm:w-[400px]'>
          <CartTotal />
          <button
            onClick={() => navigate("/place-order")}
            className='bg-black text-white px-6 py-3 mt-4 w-full sm:w-auto text-sm rounded hover:bg-gray-800 transition'
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
















