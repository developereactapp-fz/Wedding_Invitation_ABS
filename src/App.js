import React, { useEffect } from 'react';
import ProgressBar from './components/ProgressBar';
import LanternLayer from './components/LanternLayer';
import Hero from './sections/Hero';
import GeometricDivider from './components/GeometricDivider';
import Blessing from './sections/Blessing';
import CoupleScene from './sections/CoupleScene';
import Events from './sections/Events';
import RSVP from './sections/RSVP';
import Details from './sections/Details';
import Countdown from './sections/Countdown';
import Footer from './sections/Footer';
import './App.css';

function App() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('on');
        }
      });
    }, observerOptions);

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => observer.observe(el));

    return () => {
      reveals.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="App">
      <ProgressBar />
      <LanternLayer />
      <Hero />
      <GeometricDivider variant="light" />
      <Blessing />
      <GeometricDivider variant="dark" />
      <CoupleScene />
      <GeometricDivider variant="light" />
      <Events />
      <RSVP />
      <Details />
      <Countdown />
      <Footer />
    </div>
  );
}

export default App;
