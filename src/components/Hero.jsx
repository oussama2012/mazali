import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const handleShopNow = () => {
    const message = encodeURIComponent("Bonjour, I would like to know more about your fragrances collection.");
    window.open(`https://wa.me/212655561692?text=${message}`, '_blank');
  };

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
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        {/* Fallback gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-cream/80 to-white/80"></div>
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
              Essence of
              <span className="block text-luxury-gold drop-shadow-2xl">Elegance</span>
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
              Découvrez notre collection signature de fragrances, créée avec les ingrédients les plus fins 
              pour révéler des parfums inoubliables qui définissent votre personnalité unique.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex items-center justify-center space-x-6 text-2xl md:text-3xl"
            >
              <span className="font-serif font-bold text-luxury-gold drop-shadow-lg">180 DH</span>
              <span className="text-white/60 line-through font-light">250 DH</span>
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
                Découvrir la Collection
              </motion.button>
              
              <motion.a
                href="https://wa.me/212655561692?text=Bonjour,%20j'aimerais%20en%20savoir%20plus%20sur%20vos%20fragrances"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-lg px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 hover:border-white/50 transform transition-all duration-300"
              >
                Conseil Personnalisé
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
