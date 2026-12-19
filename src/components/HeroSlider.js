import React from 'react';
import Carousel from './Carousel';
import AboutUs from '../pages/AboutUs';
import Services from '../pages/Services';
import WhyChooseUs from '../pages/WhyChooseUs';
import VehicleFleet from '../pages/VehicleFleet';
import PremiumFeatures from '../pages/PremiumFeatures';
import WhatWeDo from '../pages/WhatWeDo';
import BookYourRide from '../pages/BookYourRide';
import Testimonials from '../pages/Testimonials';
import FAQ from '../pages/FAQ';
import LatestBlogs from '../pages/LatestBlogs';
import About from './AboutSection';
import VideoSlider from './VideoSlider';

const HeroSection = () => {
  
  return (

    <div className="th-hero-wrapper hero-1" id="hero">
              {/* <Carousel/> */}
              <VideoSlider/>
              {/* <AboutUs/> */}
              <About/>
              <Services/>
              <WhyChooseUs/>
              <VehicleFleet/>
              <PremiumFeatures/>
              <WhatWeDo/>
              <BookYourRide/>
              <Testimonials/>
              <FAQ/>
              <LatestBlogs/>
    </div>
  );
};

export default HeroSection;
