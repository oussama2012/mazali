import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';

const Hero = () => {
  const { lang } = useLang();
  const isAr = lang === 'ar';

  const handleShopNow = () => {
    const text = isAr
      ? 'مرحبا، أود معرفة المزيد عن تشكيلتكم من العطور.'
      : 'Bonjour, I would like to know more about your fragrances collection.';
    const message = encodeURIComponent(text);
    window.open(`https://wa.me/212655561692?text=${message}`, '_blank');
  };

  const ctaHref = isAr
    ? `https://wa.me/212655561692?text=${encodeURIComponent('مرحبا، أود معرفة المزيد عن تشكيلتكم من العطور.')}`
    : `https://wa.me/212655561692?text=${encodeURIComponent("Bonjour, j'aimerais en savoir plus sur vos fragrances")}`;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>
      </div>
      
      <div className="container-max section-padding relative z-10">
        <div className="flex items-center justify-center min-h-screen">
          {/* Centered Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-center max-w-4xl mx-auto space-y-8"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight"
            >
              {isAr ? 'جوهر' : 'Essence of'}
              <span className="block text-luxury-gold drop-shadow-2xl">{isAr ? 'الأناقة' : 'Elegance'}</span>
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="w-24 h-1 bg-luxury-gold mx-auto rounded-full"
            />
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="text-xl md:text-2xl text-white/95 leading-relaxed max-w-3xl mx-auto font-light"
            >
              {isAr
                ? 'اكتشف تشكيلتنا المميزة من العطور المصنوعة من أجود المكوّنات لتكشف عن عبير لا يُنسى يعكس شخصيتك الفريدة.'
                : 'Découvrez notre collection signature de fragrances, créée avec les ingrédients les plus fins pour révéler des parfums inoubliables qui définissent votre personnalité unique.'}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex items-center justify-center space-x-6 text-2xl md:text-3xl"
            >
              <span className="font-serif font-bold text-luxury-gold drop-shadow-lg">129 DH</span>
              <span className="text-white/60 line-through font-light">180 DH</span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <motion.button 
                onClick={handleShopNow}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-8 py-4 shadow-2xl hover:shadow-luxury-gold/20 transform transition-all duration-300"
              >
                {isAr ? 'اكتشف المجموعة' : 'Découvrir la Collection'}
              </motion.button>
              
              <motion.a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-lg px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 hover:border-white/50 transform transition-all duration-300"
              >
                {isAr ? 'استشارة مخصصة' : 'Conseil Personnalisé'}
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-luxury-gold rounded-full blur-3xl"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.03, scale: 1 }}
          transition={{ duration: 2, delay: 0.8 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-luxury-dark rounded-full blur-3xl"
        />
      </div>
    </section>
  );
};

export default Hero;
