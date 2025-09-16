import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PackHomme from './components/PackHomme';
import PackFemme from './components/PackFemme';
import PackSurMesure from './components/PackSurMesure';
import Lifestyle from './components/Lifestyle';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ContactUs from './components/ContactUs';
import AboutUs from './components/AboutUs';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (hash === 'contact') {
        setCurrentPage('contact');
      } else if (hash === 'about') {
        setCurrentPage('about');
      } else {
        setCurrentPage('home');
      }
    };

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    // Check initial hash
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'contact':
        return <ContactUs />;
      case 'about':
        return <AboutUs />;
      default:
        return (
          <>
            <Hero />
            <div id="packs">
              <PackHomme />
              <PackFemme />
              <PackSurMesure />
            </div>
            <Lifestyle />
            <Newsletter />
          </>
        );
    }
  };

  return (
    <div className="App">
      <Header />
      {renderPage()}
      <Footer />
    </div>
  );
}

export default App;
