import React from 'react'

const Title = ({text1,text2}) => {
  return (
    <div>
       <div className='items-center mb-3 inline-flex gap-2'>
<p className='text-gray-600 '>{text1}<span className='text-gray-600 font-medium'>{text2}</span></p>
<p className='w-8 sm:w-12 h-[1px ] sm:h-[2px] bg-gray-700 '></p>
       </div>
    </div>
  )
}

export default Title