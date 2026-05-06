import React, { useContext } from "react";
import Slider from "../Components/Slider";
import Services from "../Components/Services";
import Quiz from "../Components/Quiz";
import HeroHome from "../Components/HeroHome";
import HeroCardsSection from "../Components/HeroCardsSection";
import DeltestsHero from "../Components/DeltestsHero";
import Pricing from "../Components/Pricing";
import AboutSection from "../Components/AboutSection";
import Quotients from "../Components/Quotients";
import WhyChooseUs from "../Components/WhyChooseUs";
import ContactSection from "../Components/ContactSection";
import PrivacyPolicyHero from "../Components/PrivacyPolicyHero";
import PrivacyPolicy from "../Components/PrivacyPolicy";
// import { ThreeCircles } from 'react-loader-spinner'

const Home = () => {
  return (
    <div className="  pt-32  ">
      <HeroHome />
      <HeroCardsSection />
      <DeltestsHero />
      <Pricing />
      <AboutSection />
      <Quotients />
      <WhyChooseUs />
      <ContactSection />
      <PrivacyPolicyHero/>
      <PrivacyPolicy/>
      {/* <Services />
      <Quiz /> */}
    </div>
  );
};

export default Home;
