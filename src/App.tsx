import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import Collateral from './components/Collateral';
import Features from './components/Features';
import Locations from './components/Locations';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingSocials from './components/FloatingSocials';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Calculator />
        <Collateral />
        <Features />
        <Locations />
        <Contact />
      </main>
      <Footer />
      <FloatingSocials />
    </>
  );
}

export default App;
