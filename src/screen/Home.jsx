import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Hero from '../Components/Hero';
import About from '../Components/About';


function Home() {
  const blogData = {
    title: 'This is Pruthvi',
    description: 'GYM TRAINER.',
  };

  useEffect(() => {
    AOS.init({
      duration: 400,       // fast animation
      easing: 'ease-in-out',
      once: false,         // animation can repeat on scroll
      mirror: true,        // animate again on scroll up
    });
    AOS.refresh();          // refresh AOS after initialization
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div data-aos="fade-right" data-aos-duration="400">
        <Hero
          blogTitle={blogData.title}
          blogDescription={blogData.description}
        />
      </div>

      <div data-aos="fade-up" data-aos-duration="400">
        <About />
      </div>






    </div>
  );
}

export default Home;
