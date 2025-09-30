import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';

const Newsletter = () => {
  const { lang } = useLang();
  const isAr = lang === 'ar';
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // Simulate subscription
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-luxury-dark to-gray-900">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-white mb-6"
          >
            {isAr ? 'ابقَ على اطلاع' : 'Restez Informé'}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto"
          >
            {isAr
              ? 'سنوافيك بآخر منتجاتنا وعروضنا المميزة. انضم إلى مجتمع محبّي العطور الفاخرة.'
              : "Nous vous tiendrons au courant de nos nouveaux produits et de nos offres exceptionnelles. Rejoignez notre communauté d'amateurs de fragrances raffinées."}
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={isAr ? 'بريدك الإلكتروني' : 'Votre adresse email'}
              required
              className="flex-1 px-6 py-4 rounded-lg border-2 border-gray-600 bg-white/10 text-white placeholder-gray-400 focus:border-luxury-gold focus:outline-none transition-colors duration-300"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-luxury-gold text-white font-medium rounded-lg hover:bg-opacity-90 transition-all duration-300 whitespace-nowrap"
            >
              {isAr ? 'اشترك' : "S'abonner"}
            </motion.button>
          </motion.form>

          {isSubscribed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="mt-4 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-300"
            >
              {isAr ? 'شكراً لاشتراكك! ستتلقى آخر أخبارنا قريباً.' : 'Merci pour votre inscription ! Vous recevrez bientôt nos dernières nouvelles.'}
            </motion.div>
          )}

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-sm text-gray-400 mt-4"
          >
            {isAr ? 'نحترم خصوصيتك. يمكنك إلغاء الاشتراك في أي وقت.' : 'Nous respectons votre vie privée. Vous pouvez vous désabonner à tout moment.'}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
