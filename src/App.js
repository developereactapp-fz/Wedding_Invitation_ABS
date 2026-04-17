import React from 'react';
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
