import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';

const PackFemme = () => {
  const { lang } = useLang();
  const isAr = lang === 'ar';
  const handleOrderNow = () => {
    const fragrances = "Taj, Mon Paris, Miss Dior, L’interdit, Coco mademoiselle";
    const message = encodeURIComponent(
      isAr
        ? `مرحبا، أود طلب:\nالباقة: باقة النساء\nالعطور: ${fragrances}`
        : `Bonjour, I would like to order:\nPack: Pack Femme\nFragrances: ${fragrances}`
    );
    window.open(`https://wa.me/212655561692?text=${message}`, '_blank');
  };

  return (
    <section className="py-20 bg-white">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Image - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative z-10">
              <img 
                src="/pack femme.jpg" 
                alt="Pack Femme"
                className="w-full rounded-lg shadow-2xl"
              />
            </div>
            
            {/* Decorative Elements */}
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              viewport={{ once: true }}
              className="absolute -top-6 -left-6 w-24 h-24 border-4 border-luxury-gold rounded-full opacity-30"
            />
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 1 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 w-20 h-20 bg-luxury-gold rounded-full opacity-20"
            />
          </motion.div>

          {/* Text Content - Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6 order-1 lg:order-2"
          >
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark"
            >
              {isAr ? 'باقة النساء' : 'Pack Femme'}
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-lg text-gray-700 leading-relaxed"
            >
              {isAr
                ? 'مجموعة نسائية استثنائية تحتفي بالأنوثة والأناقة. ثلاث عطور رقيقة وفاخرة تكشف أنوثتك برقيّ وتميّز. كل عطر يحكي قصة جمال خالدة.'
                : "Une collection féminine d'exception qui célèbre la grâce et l'élégance. Trois fragrances délicates et raffinées, créées pour révéler votre féminité avec subtilité et sophistication. Chaque parfum raconte une histoire unique de beauté intemporelle."}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="space-y-3"
            >
              <h3 className="text-xl font-serif font-semibold text-luxury-gold mb-4">
              {isAr ? 'العطور المتضمنة:' : 'Fragrances Incluses:'}
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-luxury-gold rounded-full"></div>
                <span className="text-gray-700">Taj - {isAr ? 'أناقة فاخرة' : 'Élégance raffinée'}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-luxury-gold rounded-full"></div>
                <span className="text-gray-700">Mon Paris - {isAr ? 'رومانسية باريسية' : 'Romance parisienne'}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-luxury-gold rounded-full"></div>
                <span className="text-gray-700">Miss Dior - {isAr ? 'أنوثة رقيقة' : 'Féminité délicate'}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-luxury-gold rounded-full"></div>
                <span className="text-gray-700">L’interdit - {isAr ? 'تألّق جريء' : 'Éclat audacieux'}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-luxury-gold rounded-full"></div>
                <span className="text-gray-700">Coco mademoiselle - {isAr ? 'أناقة خالدة' : 'Élégance intemporelle'}</span>
              </div>
            </div>
          </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4"
            >
              <span className="text-3xl font-serif font-bold text-luxury-gold">129 DH</span>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              onClick={handleOrderNow}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary hover:shadow-xl transform transition-all duration-300"
            >
              {isAr ? 'اطلب الآن' : 'Commander Maintenant'}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PackFemme;
