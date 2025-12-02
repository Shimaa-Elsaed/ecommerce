import React from 'react'

const Newsletter = () => {
    const onSubmitHandler=(event)=>{
event.preventDefault();
        // منع إعادة تحميل الصفحة عند إرسال الفورم (ده السلوك الافتراضي)

    }
  return (
    <div className='text-center m-16'>
        <p className='text-2xl font-medium text-gray-600'>Subscribe now & get 24% offer</p>
        <p className='text-gray-400 mt-3'>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos neque beatae necessitatibus placeat vitae unde totam corrupti iste omnis. Assumenda quaerat distinctio sit dignissimos laboriosam, blanditiis reiciendis delectus quibusdam tempora!
        </p>
        <form onSubmit={onSubmitHandler} className=' w-full sm:w-1/2  flex items-center gap-3 mx-auto border pl-3 my-6'>
            <input className='w-full sm: flex-1 outline-none  ' required placeholder='enter your email ' type='email'/>
            <button type='submit' className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>
         </form>
        
    </div>
  )
}

export default Newsletter