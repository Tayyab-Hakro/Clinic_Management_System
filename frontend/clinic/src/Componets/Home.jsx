import React from 'react'
import Navbar from '../Componets/Navbar'
import Heropage from '../Componets/Heropage';
import DoctorList from '../Componets/DoctorList';
import IntroSection from './intersection';
import SpecialtyCard, { FeedbackSection, Footer } from './SpecialtyCard';
function Home() {
  return (
    <div>
        <Navbar/>
        <Heropage/>
        <DoctorList/>
        <IntroSection/>
        <SpecialtyCard/>
        <FeedbackSection/>
        <Footer/>
    </div>
  )
}

export default Home
