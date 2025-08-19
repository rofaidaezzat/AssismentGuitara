import React from "react";

import HeroSection from "./HeroSection";
import HotelFooter from "./HotelFooter";

import TestimonialsSection from "./TestimonialsSection";
import AboutSection from "./AboutSection";
import RoomsAndSuitesSection from "./Rooms & Suites Section";
import VideoBanner from "./VideoBanner";
import ServicesSection from "./ServicesSection";
import FoodDrinkSection from "./Food & Drink Section";
import SpecialOffersSection from "./SpecialOffersSection";

import HotelNews from "./HotelNews";
import InstagramSection from "./InstagramSection";
import StaffSection from "./ExpertStaffPersons";
import SlantedMarquee from "./SlantedMarquee";

interface LuxuryHotelProps {
  className?: string;
}

const LuxuryHotel: React.FC<LuxuryHotelProps> = ({ className }) => {
  const handleSearch = (searchData: any) => {
    console.log("Search data:", searchData);
  };

  return (
    <div className={className}>
      <main>
        <HeroSection onSearch={handleSearch} />
        <AboutSection />
        <SlantedMarquee />
        <RoomsAndSuitesSection />
        <ServicesSection />
        <VideoBanner />
        <FoodDrinkSection />
        <SpecialOffersSection />
        <TestimonialsSection />
        <StaffSection />
        <HotelNews />
        <InstagramSection />
      </main>
      <HotelFooter />
    </div>
  );
};

export default LuxuryHotel;
