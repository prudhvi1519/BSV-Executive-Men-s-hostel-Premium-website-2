import React from 'react';
import FloatingDock from './components/FloatingDock';
import Hero from './components/Hero';
import LocationMap from './components/LocationMap';
import Amenities from './components/Amenities';
import FoodMenu from './components/FoodMenu';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-sans text-slate-900 bg-[#FAFAFA] min-h-screen selection:bg-blue-500 selection:text-white">
      <FloatingDock />
      <Hero />
      <LocationMap />
      <Amenities />
      <FoodMenu />
      <Pricing />
      <Footer />
    </div>
  );
};

export default App;