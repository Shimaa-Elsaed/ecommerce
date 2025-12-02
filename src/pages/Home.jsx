import React from 'react'
import Hero from '../Components/Hero'
import LatestCollection from '../Components/LatestCollection'
import Bestsallers from '../Components/Bestsallers'
import Ourpolicy from '../Components/Ourpolicy'
import Newsletter from '../Components/Newsletter'

const Home = () => {
  return (
    <div className='m-10'>
      <Hero/>
      <LatestCollection/>
      <Bestsallers/>
      <Ourpolicy/>
      <Newsletter/>
    </div>
  )
}

export default Home