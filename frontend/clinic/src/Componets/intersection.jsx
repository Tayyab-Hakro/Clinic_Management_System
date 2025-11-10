// IntroSection.jsx
import React from 'react';

const IntroSection = () => {
  return (
    <section className="py-16 bg-white md:py-20">
      <div className="container flex flex-col items-center px-6 mx-auto md:px-12 lg:flex-row lg:space-x-12">
        
        {/* Images Mockup */}
        <div className="w-full mb-10 lg:w-1/2 lg:mb-0">
          <div className="w-full overflow-hidden bg-gray-200 shadow-lg h-72 md:h-96 rounded-xl">
             {/* Replace with actual image of two doctors */}
             <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZG9jdG9yfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=1200" 
                alt="Two doctors consulting" 
                className="object-cover w-full h-full"
             />
          </div>
        </div>

        {/* Text Content */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-3xl font-bold leading-snug text-gray-800 md:text-4xl">
            World-Class Preventive, Prescriptive & Curative Healthcare
          </h2>
          <p className="mt-4 text-gray-600">
            A comprehensive approach to health, focusing on prevention, early diagnosis, and effective treatment. Our mission is to provide personalized and exceptional care.
          </p>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li><span className="font-semibold text-blue-600">✓</span> Best-in-class equipment</li>
            <li><span className="font-semibold text-blue-600">✓</span> Experienced medical team</li>
            <li><span className="font-semibold text-blue-600">✓</span> Patient-centric service</li>
          </ul>
          <button className="px-6 py-3 mt-8 font-medium text-white transition duration-300 bg-blue-600 rounded-lg shadow-md hover:bg-blue-700">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;