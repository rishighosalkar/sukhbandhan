import React from 'react';
import { Navbar, Footer } from '@/components';
import LandingPage from '@/pages/LandingPage';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <LandingPage />
      <Footer />
    </div>
  );
}

export default App;
