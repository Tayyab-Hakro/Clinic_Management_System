// HeroSection.jsx
import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative py-16 overflow-hidden bg-gray-50 md:py-24">
      <div className="container flex flex-col items-center justify-between px-6 mx-auto md:px-12 lg:flex-row">
        <div className="max-w-xl mb-10 lg:mb-0">
          <h1 className="text-4xl font-extrabold leading-tight text-gray-800 md:text-5xl">
            Get Expert <span className="text-blue-600">Medical Consultation!</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
          </p>
          <button className="px-8 py-3 mt-8 text-lg font-semibold text-white transition duration-300 bg-blue-600 rounded-lg shadow-xl hover:bg-blue-700">
            Book Appointment
          </button>
        </div>
        
        {/* Doctor Image Mockup */}
        <div className="relative flex justify-center w-full lg:w-1/2 lg:justify-end">
          <div className="w-80 h-96 lg:w-[400px] lg:h-[480px] bg-gray-300 rounded-lg shadow-2xl overflow-hidden">
             {/* Replace this div with an actual image tag for the doctor */}
             <img 
                src="https://img.freepik.com/free-photo/cheerful-young-medic-hospital_23-2147763852.jpg?semt=ais_hybrid&w=740&q=80" 
                alt="Smiling  Doctor" 
                className="object-cover w-full h-full"
             />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;