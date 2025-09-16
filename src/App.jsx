import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


import Header from "./Components/Header";
import HeroSecrion from "./Components/HeroSection";
import CustomCursor from "./Components/CustomCursor";
import AboutSection from "./Components/AboutSection";
import ProjectSection from "./Components/ProjectSection"
import ContactSection from "./Components/ContactSection"


export default function App() {

  useEffect(() => {
    // Register the ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    //refresh ScrollTrigger on component mount
    ScrollTrigger.refresh();

    // Optional: Cleanup function to kill all ScrollTriggers on unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [])

  return (
    <>
      <Header />
      <HeroSecrion />
      <CustomCursor />
      <AboutSection />
      <ProjectSection />
      <ContactSection />
    </>
  )
}