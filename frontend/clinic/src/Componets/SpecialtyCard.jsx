import React, { useState, useEffect } from 'react';

// --- Reusable Components ---

const IconPlaceholder = ({ active, iconPath }) => (
  // Icons are mapped to the SVG paths provided by the specialty data
  <div className={`w-14 h-14 flex items-center justify-center rounded-xl transition duration-300 ${active ? 'bg-white text-blue-600 shadow-md' : 'bg-blue-100 text-blue-600'}`}>
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d={iconPath} />
    </svg>
  </div>
);

const SpecialtyCard = ({ title, description, active, iconPath }) => {
  const cardClasses = active
    ? 'bg-blue-600 text-white shadow-xl transform scale-[1.03] ring-4 ring-blue-300'
    : 'bg-white text-gray-800 hover:shadow-lg hover:border-blue-300';

  const titleClasses = active ? 'text-white' : 'text-gray-900';
  const descClasses = active ? 'text-blue-100' : 'text-gray-600';
  
  // Custom font class for handwritten look (defined in the main HTML structure)
  const handwritingClass = 'font-handwritten text-2xl tracking-wider';

  return (
    <div className={`p-6 border border-gray-100 rounded-2xl transition duration-500 cursor-pointer ${cardClasses}`}>
      <IconPlaceholder active={active} iconPath={iconPath} />
      <h3 className={`mt-5 font-semibold ${handwritingClass} ${titleClasses}`}>{title}</h3>
      <p className={`mt-2 text-sm ${descClasses}`}>{description}</p>
    </div>
  );
};

const FeedbackCard = ({ text, name, title }) => {
  return (
    <div className="p-6 transition duration-300 bg-white border border-gray-100 shadow-lg rounded-xl hover:shadow-xl">
      <div className="flex mb-3 text-yellow-500">
        {'★'.repeat(5)}
      </div>
      <p className="text-sm italic text-gray-700">"{text}"</p>
      <div className="flex items-center pt-3 mt-5 border-t border-gray-100">
        {/* Avatar Placeholder */}
        <div className="flex-shrink-0 w-10 h-10 mr-3 bg-blue-200 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-full h-full p-1 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
        </div>
        <div>
          <p className="text-base font-semibold text-gray-900">{name}</p>
          <p className="text-xs text-blue-600">{title}</p>
        </div>
      </div>
    </div>
  );
};

// --- Page Sections ---

const specialtiesData = [
  { 
    title: "Dentistry", 
    description: "Comprehensive dental care for all ages and complex procedures.", 
    active: false, 
    iconPath: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
  },
  { 
    title: "General Diagnosis", 
    description: "Accurate and swift diagnosis for common and specialized ailments.", 
    active: true, 
    iconPath: "M9 12l2 2 4-4m5.655-1.899L20.244 5.75A2 2 0 0018 3.5H6a2 2 0 00-2 2v13a2 2 0 002 2h8.5c.34 0 .671-.064 1.002-.191l3.5-1.5c.67-.286 1.111-.968 1.111-1.696V9.897a2 2 0 00-.545-1.397z" 
  },
  { 
    title: "Neuro Surgery", 
    description: "Advanced surgical procedures for the nervous system and brain.", 
    active: false, 
    iconPath: "M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0V14m3 6a1.5 1.5 0 00-3 0v-2.5m-3-6h8m-8 0a1.5 1.5 0 013 0M6 20h9a2 2 0 002-2v-2a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2zm11 0a1 1 0 100-2 1 1 0 000 2z" 
  },
  { 
    title: "Cardiology", 
    description: "Expert care for heart and circulatory conditions, screening, and surgery.", 
    active: false, 
    iconPath: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
  },
  { 
    title: "Rheumatology", 
    description: "Diagnosis and treatment for musculoskeletal and autoimmune disorders.", 
    active: false, 
    iconPath: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2m-9 0V3h4v2m-4 0h8" 
  },
  { 
    title: "Trained Staff", 
    description: "Our entire staff is highly trained, certified, and deeply compassionate.", 
    active: false, 
    iconPath: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20v-2c0-.656-.126-1.283-.356-1.857M9 20v-2a3 3 0 00-5.356-1.857M10 20v-9a3 3 0 013-3h4a2 2 0 012 2v10m-9 4h6m-3-12a2 2 0 110-4 2 2 0 010 4z" 
  },
  { 
    title: "DNA Mapping", 
    description: "Personalized genetic risk assessment and counseling services.", 
    active: false, 
    iconPath: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.477 3-10S13.657 3 12 3s-3 4.477-3 10 3 10 3 10z" 
  },
  { 
    title: "Ophtalmology", 
    description: "Eye care specialists for check-ups, diagnostics, and vision correction.", 
    active: false, 
    iconPath: "M15 12a3 3 0 11-6 0 3 3 0 016 0zM21 12c0 1.25-1 4-1 4H4s-1-2.75-1-4 1-4 1-4h16s1 2.75 1 4z" 
  },
  { 
    title: "Medical Audit", 
    description: "Quality assurance, optimization, and validation of patient care processes.", 
    active: false, 
    iconPath: "M3 10v4m0 0l-3-3m3 3l-3 3m18-6v4m0 0l3-3m-3 3l3 3m-9 0h-2m2 0h-2m2 0h-2m2 0h-2m2 0h-2m2 0h-2m2 0h-2" 
  },
];

const SpecialtySection = () => {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="container px-6 mx-auto text-center md:px-12">
        <h2 className="mb-2 text-3xl font-extrabold text-gray-800 md:text-4xl">
          Our Specialty
        </h2>
        <p className="max-w-2xl mx-auto mb-16 text-lg text-gray-600">
          Find the expert care you need in our diverse range of medical fields, all managed by certified professionals.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialtiesData.map((spec) => (
            <SpecialtyCard 
              key={spec.title}
              title={spec.title}
              description={spec.description}
              active={spec.active}
              iconPath={spec.iconPath}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export  const ValuesSection = () => {
  const images = [
    "https://placehold.co/300x200/94A3B8/ffffff?text=Doctor+1",
    "https://placehold.co/300x200/60A5FA/ffffff?text=Doctor+2",
    "https://placehold.co/300x200/D1D5DB/ffffff?text=Doctor+3",
    "https://placehold.co/300x200/A5B4FC/ffffff?text=Doctor+4"
  ];

  return (
    <section className="py-20 bg-white md:py-28">
      <div className="container flex flex-col items-center px-6 mx-auto md:px-12 lg:flex-row lg:space-x-16">
        
        {/* Images Grid */}
        <div className="grid w-full grid-cols-2 gap-4 mb-10 lg:w-1/2 lg:mb-0">
          {images.map((src, index) => (
            <div key={index} className="w-full h-48 rounded-xl overflow-hidden shadow-xl hover:scale-[1.02] transition duration-300">
               <img 
                  src={src} 
                  alt={`Doctor ${index + 1}`} 
                  className="object-cover w-full h-full" 
                  onError={(e) => { e.target.onerror = null; e.target.src=`https://placehold.co/300x200/94A3B8/ffffff?text=Doctor+${index + 1}` }}
               />
            </div>
          ))}
        </div>

        {/* Text Content */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-3xl font-extrabold leading-snug text-gray-900 md:text-4xl">
            Our Stellar Values
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            We are deeply committed to excellence, compassion, and innovation. These core values guide every interaction and decision, ensuring optimal patient outcomes.
          </p>
          <ul className="mt-6 space-y-3 text-gray-700">
            <li className="flex items-start">
                <span className="mr-2 text-xl font-semibold text-blue-600">★</span> **Integrity:** Honest and ethical practice.
            </li>
            <li className="flex items-start">
                <span className="mr-2 text-xl font-semibold text-blue-600">★</span> **Compassion:** Caring for every patient's needs.
            </li>
            <li className="flex items-start">
                <span className="mr-2 text-xl font-semibold text-blue-600">★</span> **Excellence:** Striving for the highest quality.
            </li>
          </ul>
          <button className="px-8 py-3 mt-8 font-medium text-white transition duration-300 bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700">
            Read Our Mission
          </button>
        </div>
      </div>
    </section>
  );
};

const feedbackData = [
  { text: "The care was exceptional; the team is highly professional and made me feel completely at ease.", name: "Sarah J.", title: "Patient, New York" },
  { text: "My recovery was swift and perfectly managed. I highly recommend this clinic for specialized care.", name: "Mark T.", title: "Patient, Boston" },
  { text: "Truly world-class service. Clear communication and an effective, well-explained treatment plan.", name: "Emily C.", title: "Patient, Chicago" },
  { text: "A modern clinic with a unique focus on patient well-being and preventive health. Impressive!", name: "David L.", title: "Patient, Miami" },
];

 export const FeedbackSection = () => {
  return (
    <section className="py-20 md:py-28 bg-blue-50">
      <div className="container px-6 mx-auto md:px-12">
        <div className="flex flex-col items-start justify-between mb-12 md:flex-row md:items-end">
          <h2 className="max-w-2xl mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl md:mb-0">
            Read feedback about our services and wonderful team!
          </h2>
          <div className="flex flex-shrink-0 space-x-3">
            {/* Navigation buttons mock */}
            <button className="flex items-center justify-center w-12 h-12 text-blue-600 transition duration-300 bg-white border border-blue-600 rounded-full shadow-md hover:bg-blue-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button className="flex items-center justify-center w-12 h-12 text-white transition duration-300 bg-blue-600 rounded-full shadow-md hover:bg-blue-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {feedbackData.map((feedback, index) => (
            <FeedbackCard 
              key={index}
              text={feedback.text}
              name={feedback.name}
              title={feedback.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

 export const Footer = () => {
  const FooterLink = ({ children }) => (
    <li><a href="#" className="text-sm transition duration-150 hover:text-blue-400">{children}</a></li>
  );
  
  return (
    <footer className="pt-16 pb-8 text-gray-400 bg-gray-900">
      <div className="container px-6 mx-auto md:px-12">
        <div className="grid grid-cols-2 gap-10 pb-10 mb-8 border-b border-gray-700 md:grid-cols-4 lg:grid-cols-5">
          
          {/* Logo & Social */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4 text-2xl font-extrabold text-white">
              Studios<span className="text-blue-500">Doctor</span>
            </div>
            <p className="max-w-xs text-sm">Expert medical consultation, focusing on your long-term health and well-being.</p>
            <div className="flex mt-6 space-x-3">
              {/* Social Icons Mock */}
              {['F', 'T', 'I'].map((icon, index) => (
                 <a key={index} href="#" className="flex items-center justify-center w-8 h-8 text-xs font-bold text-white transition duration-300 bg-gray-700 rounded-full hover:bg-blue-600">
                     {icon}
                 </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-3">
              <FooterLink>Book Appointment</FooterLink>
              <FooterLink>Find a Doctor</FooterLink>
              <FooterLink>Our Service Hours</FooterLink>
              <FooterLink>Medical Blog</FooterLink>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">About Us</h4>
            <ul className="space-y-3">
              <FooterLink>Our Story</FooterLink>
              <FooterLink>Our Team</FooterLink>
              <FooterLink>Careers</FooterLink>
              <FooterLink>Privacy Policy</FooterLink>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="mb-4 text-lg font-semibold text-white">Contact</h4>
            <ul className="space-y-3">
              <li className="text-sm">Email: <a href="mailto:info@studiosdoctor.com" className="hover:text-blue-500">info@studiosdoctor.com</a></li>
              <li className="text-sm">Phone: <a href="tel:1234567890" className="hover:text-blue-500">+1 (234) 567-890</a></li>
              <li className="text-sm">Address: 123 Health Ave, Suite 400, City, State</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-4 text-sm text-center text-gray-500">
          &copy; {new Date().getFullYear()} StudiosDoctor. All rights reserved. | Crafted with care.
        </div>
      </div>
    </footer>
  );
};

export default SpecialtySection;
