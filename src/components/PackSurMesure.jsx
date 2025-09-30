import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';

const PackSurMesure = () => {
  const { lang } = useLang();
  const isAr = lang === 'ar';
  const [fragrances, setFragrances] = useState({
    fragrance1: '',
    fragrance2: '',
    fragrance3: '',
    fragrance4: '',
    fragrance5: ''
  });


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFragrances(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // removed: handleCustomInputChange (no longer needed)

  const handleOrderNow = () => {
    const fragranceList = [
      fragrances.fragrance1,
      fragrances.fragrance2,
      fragrances.fragrance3,
      fragrances.fragrance4,
      fragrances.fragrance5,
    ]
      .filter(f => f.trim() !== '')
      .join(', ');

    if (fragranceList) {
      const message = encodeURIComponent(
        isAr
          ? `مرحبا، أود طلب:\nالباقة: باقة حسب الطلب\nالعطور: ${fragranceList}`
          : `Bonjour, I would like to order:\nPack: Pack Sur-Mesure (Custom Pack)\nFragrances: ${fragranceList}`
      );
      window.open(`https://wa.me/212655561692?text=${message}`, '_blank');
    } else {
      alert(isAr ? 'يرجى اختيار عطر واحد على الأقل لباقة حسب الطلب.' : 'Veuillez sélectionner au moins une fragrance pour votre pack personnalisé.');
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-luxury-cream to-luxury-beige">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-6"
          >
            {isAr ? 'باقة حسب الطلب' : 'Pack Sur-Mesure'}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto mb-8"
          >
            {isAr
              ? 'أنشئ باقتك الخاصة باختيار ثلاثة عطور مفضّلة لديك. تجربة فريدة تعكس ذوقك وأسلوبك بدقّة.'
              : 'Créez votre collection personnalisée en choisissant vos trois fragrances préférées. Une expérience unique qui reflète parfaitement votre style et vos préférences olfactives. Laissez libre cours à votre créativité et composez le pack de vos rêves.'}
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1563170351-be82bc888aa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Pack Sur-Mesure - Collection Personnalisée"
                className="w-full rounded-lg shadow-2xl"
              />
            </div>
            
            {/* Decorative Elements */}
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              viewport={{ once: true }}
              className="absolute -top-8 -right-8 w-32 h-32 border-4 border-luxury-gold rounded-full opacity-20"
            />
            <motion.div
              initial={{ scale: 0, rotate: 90 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 1 }}
              viewport={{ once: true }}
              className="absolute -bottom-8 -left-8 w-24 h-24 bg-luxury-gold rounded-full opacity-15"
            />
          </motion.div>

          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-white rounded-lg p-8 shadow-xl">
              <h3 className="text-2xl font-serif font-semibold text-luxury-dark mb-6 text-center">
                {isAr ? 'اختر 3 عطور' : 'Choisissez Vos 3 Fragrances'}
              </h3>
              
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isAr ? 'العطر الأول' : 'Première Fragrance'}
                  </label>
                  <input
                    type="text"
                    name="fragrance1"
                    value={fragrances.fragrance1}
                    onChange={handleInputChange}
                    placeholder="Ex: Rose Noir, Citrus Dreams..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isAr ? 'العطر الثاني' : 'Deuxième Fragrance'}
                  </label>
                  <input
                    type="text"
                    name="fragrance2"
                    value={fragrances.fragrance2}
                    onChange={handleInputChange}
                    placeholder="Ex: Amber Nights, Ocean Breeze..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isAr ? 'العطر الثالث' : 'Troisième Fragrance'}
                  </label>
                  <input
                    type="text"
                    name="fragrance3"
                    value={fragrances.fragrance3}
                    onChange={handleInputChange}
                    placeholder="Ex: Golden Oud, Vanilla Silk..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isAr ? 'العطر الرابع' : 'Quatrième Fragrance'}
                  </label>
                  <input
                    type="text"
                    name="fragrance4"
                    value={fragrances.fragrance4}
                    onChange={handleInputChange}
                    placeholder="Ex: Musk Radiance, Cedar Bloom..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isAr ? 'العطر الخامس' : 'Cinquième Fragrance'}
                  </label>
                  <input
                    type="text"
                    name="fragrance5"
                    value={fragrances.fragrance5}
                    onChange={handleInputChange}
                    placeholder="Ex: Lavender Mist, Spiced Saffron..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                  />
                </motion.div>
              </div>

              {/* removed: extra generic inputs section */}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                viewport={{ once: true }}
                className="mt-6 p-4 bg-luxury-cream rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium text-gray-700">{isAr ? 'سعر الباقة:' : 'Prix du Pack:'}</span>
                  <span className="text-2xl font-serif font-bold text-luxury-gold">129 DH</span>
                </div>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                viewport={{ once: true }}
                onClick={handleOrderNow}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary mt-6 hover:shadow-xl transform transition-all duration-300"
              >
                {isAr ? 'اطلب عبر واتساب' : 'Commander sur WhatsApp'}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PackSurMesure;
