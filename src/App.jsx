import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Skills from './components/Skills/Skills';
import FeaturedProjects from './components/FeaturedProjects/FeaturedProjects';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="w-full min-h-screen bg-lavender-light flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto flex flex-col items-center">
        <Hero />
        <Skills />
        <FeaturedProjects />
      </main>
      <Footer />
    </div>
  );
}

export default App;
