// src/components/HomePage.jsx
import React from 'react';
import Hero from './Hero';
import About from './About';
import CombinedServices from './CombinedServices';
import Contact from './Contact';

const HomePage = () => {
  return (
    <>
      <Hero />
      <div id="about">
        <About />
      </div>
      <div id="services">
        <CombinedServices />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </>
  );
};

export default HomePage;