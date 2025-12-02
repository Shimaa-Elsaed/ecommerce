



import React, { useContext, useEffect, useState } from 'react'
import { Shopcontext } from '../context/Shopcontext' // جايب بيانات المنتجات من السياق
import { assets } from '../assets/frontend_assets/assets' // ايقونات / صور ثابتة
import Title from '../Components/Title' // كومبوننت العنوان
import Productitem from '../Components/Productitem' // كومبوننت عرض كل منتج

const Collection = () => {
  const { products ,search,showSearch } = useContext(Shopcontext) // قائمة كل المنتجات من الـ context
  const [showfilter, setShowfilter] = useState(false) // حالة لاظهار الفلتر على الموبايل
  const [filterproduct, setFilterproduct] = useState([]) // المنتجات المعروضة بعد تطبيق الفلاتر

  // states لتخزين الفلاتر المختارة (الاسم دلوقتي واضح: category و subcategory)
  const [category, setCategory] = useState([]) // مصفوفة الفئات المختارة (Men, Women, ...)
const [subcategory, setSubcategory] = useState([]);
const [sortType,setSortType]=useState("relavent")
  // toggle للفئات (يضيف أو يزيل القيمة من المصفوفة)
  const toggleCategory = (e) => {
    const value = e.target.value
    if (category.includes(value)) {
      setCategory(prev => prev.filter(item => item !== value))
    } else {
      setCategory(prev => [...prev, value])
    }
  }

  // toggle للـ subcategory
 const toggleSubcategory = (e) => {
  if (subcategory.includes(e.target.value)) {
    setSubcategory(prev => prev.filter(item => item !== e.target.value));
  } else {
    setSubcategory(prev => [...prev, e.target.value]);
  }
};

// sorting function
const sortproduct = () => {
  let fpcopy = filterproduct.slice() // إنشاء نسخة جديدة من المنتجات المعروضة
  switch (sortType) {
    case "low-high": // الأصغر للسعر الأكبر
      setFilterproduct(fpcopy.sort((a, b) => a.price - b.price))
      break;

    case "high-low": // الأكبر للسعر الأصغر
      setFilterproduct(fpcopy.sort((a, b) => b.price - a.price))
      break;

    default: // relevant أو الوضع الاصلي
      applyFilter()
      break;
  }
}

// تشغيل ترتيب المنتجات عند تغيير نوع الفرز
useEffect(() => {
  sortproduct()
}, [sortType])


  // الدالة اللي بتطبق الفلترة على نسخة من المنتجات
  const applyFilter = () => {
    // عمل نسخة من المنتجات الأصلية
    let productcopy = products ? products.slice() : []

    if(showSearch&&search){
      productcopy=productcopy.filter(item=>item.name.toLowerCase().includes(search.toLowerCase()))
    }
    // لو في فئات مختارة --> فلتر على حقل item.category
    if (category.length > 0) {
      productcopy = productcopy.filter(item => category.includes(item.category))
    }

    // لو في subcategories مختارة --> فلتر على حقل item.subcategory
  
if (subcategory.length > 0) {
  productcopy = productcopy.filter(item => subcategory.includes(item.subCategory));
}

    // set للنتيجة
    setFilterproduct(productcopy)
  }

  // عند أول تحميل المكون أو تغير بيانات المنتجات نعرض كل المنتجات
  useEffect(() => {
    setFilterproduct(products || [])
  }, [products])

  // نعيد تطبيق الفلتر كل مرة تتغير الفلاتر (category أو subcategory)
  useEffect(() => {
    applyFilter()
  }, [category, subcategory, products,search,showSearch]) // ضفت products كمان عشان لو اتغيرت البيانات ينعاد التطبيق

  return (
    <div className='px-4 sm:px-10 py-10'> {/* padding من الجوانب */}
      <div className='flex flex-col sm:flex-row gap-6'> {/* عمود على موبايل، صف على شاشات أكبر */}
        {/* ================= Filters Section ================= */}
        <div className='sm:w-1/4'> {/* 25% عرض على الشاشات الكبيرة */}
          <p
            className="my-2 text-xl flex items-center cursor-pointer gap-2"
            onClick={() => setShowfilter(!showfilter)} // toggle ظهور الفلتر على الموبايل
          >
            Filters
            <img
              className={`h-3 sm:hidden ${showfilter ? "rotate-90" : ""}`} // ايقونة تظهر للموبايل وتدور عند الفتح
              src={assets.dropdown_icon}
              alt=''
            />
          </p>

          {/* Category filter */}
          <div className={`border border-gray-400 pl-5 py-3 mt-6 ${showfilter ? "" : "hidden"} sm:block`}>
            <p className='mb-3 text-sm font-medium'>CATEGORIES</p> {/* عنوان الفلتر */}
            <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
              {/* كل input هنا بيستدعي toggleCategory */}
              <label className='flex gap-2 cursor-pointer'>
                <input type='checkbox' className='w-3' value={"Men"} onChange={toggleCategory} checked={category.includes("Men")} /> Men
              </label>
              <label className='flex gap-2 cursor-pointer'>
                <input type='checkbox' className='w-3' value={"Women"} onChange={toggleCategory} checked={category.includes("Women")} /> Women
              </label>
              <label className='flex gap-2 cursor-pointer'>
                <input type='checkbox' className='w-3' value={"Kids"} onChange={toggleCategory} checked={category.includes("Kids")} /> Kids
              </label>
            </div>
          </div>

          {/* Type (subcategory) filter */}
          <div className={`border border-gray-400 pl-5 py-3 mt-6 ${showfilter ? "" : "hidden"} sm:block`}>
            <p className='mb-3 text-sm font-medium'>TYPE</p>
            <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
              <label className='flex gap-2 cursor-pointer'>
                <input type='checkbox' className='w-3' value={"Topwear"} onChange={toggleSubcategory} checked={subcategory.includes("Topwear")} /> Topwear
              </label>
              <label className='flex gap-2 cursor-pointer'>
                <input type='checkbox' className='w-3' value={"Bottomwear"} onChange={toggleSubcategory} checked={subcategory.includes("Bottomwear")} /> Bottomwear
              </label>
              <label className='flex gap-2 cursor-pointer'>
                <input type='checkbox' className='w-3' value={"Winterwear"} onChange={toggleSubcategory} checked={subcategory.includes("Winterwear")} /> Winterwear
              </label>
            </div>
          </div>
        </div>

        {/* ================= Products Section ================= */}
        <div className='sm:w-3/4'> {/* 75% عرض على الشاشات الكبيرة */}
          {/* Title + Sort */}
          <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4'>
            <Title text1={"All"} text2={"Collection"} /> {/* عنوان السكشن */}
            <select onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2 py-1'>
              <option value="relevant">Sort by: Relevant</option>
              <option value="low-high">Sort by: Low to High</option>
              <option value="high-low">Sort by: High to Low</option>
            </select>
          </div>

          {/* Products Grid */}
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
            {filterproduct && filterproduct.length > 0 ? (
              filterproduct.map((item, index) => (
                <Productitem
                  key={item._id || index} // مفتاح فريد
                  name={item.name}
                  id={item._id}
                  price={item.price}
                  image={item.image} // مهم: Productitem لازم يتعامل مع array او string
                />
              ))
            ) : (
              <p className='text-gray-500 col-span-full'>No products found.</p> // رسالة لو لا منتجات بعد الفلتر
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Collection

