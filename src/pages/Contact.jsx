import React from 'react';
import Title from '../Components/Title';
import { assets } from '../assets/frontend_assets/assets';
import Newsletter from '../Components/Newsletter';

const Contact = () => {
  return (
    <div>
      {/* Section Title */}
      <div className='text-center text-2xl pt-20 border-t'>
        <Title text1={"CONTACT"} text2={"US"} />
      </div>

      {/* Contact Info Section */}
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        {/* Image */}
        <img src={assets.contact_img} alt="Contact" className='w-full md:max-w-[480px] rounded-lg shadow-md' />

        {/* Contact Details */}
        <div className='flex flex-col justify-center items-start gap-4'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-600'>
            5470 Williams Station <br />
            Suite 350 Washington, USA
          </p>
          <p className='text-gray-600'>
            Tel: (454) 555-0132 <br />
            Email: admin@forever.com
          </p>

          <p className='font-semibold text-xl text-gray-600 mt-4'>Careers at Forever</p>
          <p className='text-gray-600'>Learn more about our teams, projects, and jobs.</p>

          {/* Explore Jobs Button */}
          <button className='border border-black px-8 py-3 text-sm mt-2 hover:bg-black hover:text-white transition-all duration-300 rounded-md'>
            Explore Jobs
          </button>
        </div>
      </div>

      {/* Newsletter Component */}
      <Newsletter />
    </div>
  );
};

export default Contact;
