"use client"

import { useEffect, useState } from 'react';
import Footer from '@/components/home/Footer';
import CTA from '@/components/home/Cta';
import Features from '@/components/home/Features';
import Hero from '@/components/home/Hero';
import Stats from '@/components/home/Stats';
import Navbar from '@/components/home/Navbar';
import AnimatedBG from '@/components/home/AnimatedBG';

const page = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Animated Background */}
      <AnimatedBG darkMode={darkMode}/>

      {/* Navbar */}
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} isScrolled={isScrolled} setIsScrolled={setIsScrolled}/>

      <div className={`absolute top-0 left-0 w-full h-full ${darkMode ? 'hidden' : 'block'}`} >
        <div className="bg-gradient-to-r from-[#021b5f] to-[#4965b3] transform -skew-y-7 h-[80vh] origin-top-left"></div>
      </div>
      {/* Hero Section */}
      <Hero darkMode={darkMode}/>

      {/* Stats Section */}
      <Stats darkMode={darkMode}/>

      {/* Features Section */}
      <Features darkMode={darkMode}/>

      {/* CTA Section */}
      <CTA darkMode={darkMode}/>

      {/* Footer */}
      <Footer darkMode={darkMode}/>   
    </div>
  );
};

export default page;