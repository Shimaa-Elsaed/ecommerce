import React, { createContext, useEffect, useState } from "react";
// استيراد React و createContext لإنشاء Context جديد
// useState لإدارة الحالات الداخلية
// useEffect لتنفيذ أكواد عند تغيير بيانات معينة

import {  products } from "../assets/frontend_assets/assets";
// استيراد المنتجات الموجودة في ملف الـ assets

import { toast } from "react-toastify";
// مكتبة Toast لعرض رسائل تنبيه للمستخدم

import { useNavigate } from "react-router-dom";
// استخدام useNavigate للتنقل بين الصفحات

// إنشاء الـ Context
export const Shopcontext = createContext();

const ShopContextProvider = (props) => {

  const delivery = 10;       // قيمة ثابتة لمصاريف الشحن
  const currency = "$";      // عملة الأسعار
  const[search,setSearch]=useState("")          // حالة لحفظ كلمة البحث في السيرش
  const[showSearch,setShowSearch]=useState(false) // حالة لإظهار وإخفاء صندوق البحث
  const [cartItem,setCartItem]=useState({})     // حالة لحفظ بيانات السلة
  const navigate=useNavigate()                  // التنقل بين الصفحات

  // إضافة المنتج إلى السلة
  const addToCart= async(itemId,size)=>{

    if(!size){   // لو المستخدم لم يحدد المقاس
      toast.error("Please select size") // يظهر رسالة خطأ
      return;
    }

    let cartData =structuredClone(cartItem)
    // عمل نسخة من بيانات السلة للحفاظ على الـ immutability

    if(cartData[itemId]){              // لو المنتج موجود بالفعل في السلة
      if(cartData[itemId][size]){      // لو نفس المقاس موجود داخل نفس المنتج
        cartData[itemId][size]+=1      // زيادة الكمية 1
      }else{
        cartData[itemId][size]=1       // إضافة المقاس لأول مرة وتحديد الكمية 1
      }
    }else{
      cartData[itemId]={}              // لو المنتج مش موجود نهائي في السلة
      cartData[itemId][size]=1         // إنشاء عنصر جديد وتحديد الكمية
    }

    setCartItem(cartData)              // تحديث حالة السلة بالبيانات الجديدة
  }

  useEffect(()=>{
    // هتنفذ في كل مرة cartItem يتغير فيها
  },[cartItem])
  

  // حساب عدد المنتجات بالسلة
  const getCartCount=()=>{
    let totalCount=0
    for(const items in cartItem){                // loop داخل عناصر السلة
      for(const item in cartItem[items]){        // loop داخل المقاسات
        try{
          if (cartItem[items][item]>0){          // لو الكمية أكبر من 0
            totalCount+=cartItem[items][item]    // إضافة الكمية للإجمالي
          }
        }catch(error){}
      }
    }
    return totalCount
  }

  // حساب إجمالي السعر داخل السلة
  const getCartAmount = ()=>{
    let totalAmount=0
    for(const items in cartItem){
      let itemInfo=products.find((product)=>product._id===items)
      // الحصول على بيانات المنتج باستخدام ID

      for(const item in cartItem[items]){
        try{
          if (cartItem[items][item]>0){
            totalAmount+=itemInfo.price*cartItem[items][item]
            // ضرب السعر في عدد القطع ثم إضافتها للإجمالي
          }
        }catch(error){}
      }
    }
    return totalAmount
  }

  // تحديث كمية منتج داخل السلة
  const updataQuanity=async(itemId,size,quantity)=>{
    let cartData =structuredClone(cartItem) // نسخة من السلة
    cartData[itemId][size]=quantity         // تغيير الكمية
    setCartItem(cartData)                   // تحديث الحالة
  }

  // الأشياء اللي هنوفرها لباقي الصفحات داخل context
  const value = {
    products,
    currency,
    delivery,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    addToCart,
    cartItem,
    getCartCount,
    updataQuanity,
    getCartAmount,
    navigate
  };

  return (
    <Shopcontext.Provider value={value}>
      {/* children معناها أن كل الصفحات داخل App تقدر تستخدم الـ context */}
      {props.children}
    </Shopcontext.Provider>
  );
};

export default ShopContextProvider; // تصدير الـ Provider لاستخدامه في المشروع كله
