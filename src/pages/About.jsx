import React from 'react'
import Title from '../Components/Title'
import { assets } from '../assets/frontend_assets/assets'
import Newsletter from '../Components/Newsletter'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={"ABOUT"} text2={"US"}/>

      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} alt="" className='w-full md:max-w-[450px] '/>

        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Necessitatibus veritatis magnam ipsa reprehenderit fuga quasi, optio aut obcaecati, recusandae iusto ducimus error ipsum modi porro quo fugiat, cupiditate hic maiores!</p>
<p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est alias fuga placeat vero neque itaque odit fugiat provident, repudiandae, fugit, dolores maiores? Incidunt, similique voluptate! Obcaecati, quaerat tenetur. Mollitia, at?</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iusto ad voluptates natus culpa quos, repellat in eos provident debitis! Necessitatibus quia animi cumque et assumenda sunt eum blanditiis, obcaecati mollitia?</p>
        </div>

      </div>
      <div className='text-3xl py-4'>
        <Title text1={"WHY"} text2={"CHOOSE US"}/>

      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20 gap-4'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurasure</b>
          <p className='text-gray-600'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quidem voluptates, tempore molestias illo ex at quam accusamus aspernatur ratione deleniti libero voluptate, alias placeat rerum velit quas sequi officiis exercitationem.

          </p>
        </div>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenciedd</b>
          <p className='text-gray-600'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quidem voluptates, tempore molestias illo ex at quam accusamus aspernatur ratione deleniti libero voluptate, alias placeat rerum velit quas sequi officiis exercitationem.
            
          </p>
        </div>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Expectional Customer Services</b>
          <p className='text-gray-600'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quidem voluptates, tempore molestias illo ex at quam accusamus aspernatur ratione deleniti libero voluptate, alias placeat rerum velit quas sequi officiis exercitationem.
            
          </p>
        </div>


      </div>
      <Newsletter/>
    </div>
    
  )
}

export default About