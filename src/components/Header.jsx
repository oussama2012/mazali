import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { lang, setLang, t } = useLang();

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-white shadow-sm sticky top-0 z-50"
    >
      <div className="container-max section-padding">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img
              src="/logo.jpg"
              alt="Mazali Parfums logo"
              className="h-14 w-14 object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#home" className="text-gray-700 hover:text-luxury-gold transition-colors duration-300 font-medium">
              {t('home')}
            </a>
            <a href="#packs" className="text-gray-700 hover:text-luxury-gold transition-colors duration-300 font-medium">
              {t('packs')}
            </a>
            <a href="#about" className="text-gray-700 hover:text-luxury-gold transition-colors duration-300 font-medium">
              {t('about')}
            </a>
            <a href="#contact" className="text-gray-700 hover:text-luxury-gold transition-colors duration-300 font-medium">
              {t('contact')}
            </a>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:border-luxury-gold transition-colors duration-300"
              title="Change language"
            >
              {lang === 'fr' ? 'AR' : 'FR'}
            </button>

            {/* Search Icon */}
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-300">
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Cart Icon */}
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-300 relative">
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-luxury-gold text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors duration-300"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.nav 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-200 py-4"
          >
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-luxury-gold transition-colors duration-300 font-medium">
                {t('home')}
              </a>
              <a href="#packs" className="text-gray-700 hover:text-luxury-gold transition-colors duration-300 font-medium">
                {t('packs')}
              </a>
              <a href="#about" className="text-gray-700 hover:text-luxury-gold transition-colors duration-300 font-medium">
                {t('about')}
              </a>
              <a href="#contact" className="text-gray-700 hover:text-luxury-gold transition-colors duration-300 font-medium">
                {t('contact')}
              </a>
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
