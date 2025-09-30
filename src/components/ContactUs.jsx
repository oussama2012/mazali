import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';

const ContactUs = () => {
  const { lang } = useLang();
  const isAr = lang === 'ar';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = encodeURIComponent(
      isAr
        ? `رسالة اتصال جديدة:\n\nالاسم: ${formData.name}\nالبريد الإلكتروني: ${formData.email}\nالهاتف: ${formData.phone}\nالموضوع: ${formData.subject}\n\nالرسالة:\n${formData.message}`
        : `Nouveau message de contact:\n\nNom: ${formData.name}\nEmail: ${formData.email}\nTéléphone: ${formData.phone}\nSujet: ${formData.subject}\n\nMessage:\n${formData.message}`
    );
    window.open(`https://wa.me/212655561692?text=${message}`, '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-luxury-cream to-white">
      <div className="container-max section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-4">
            {isAr ? 'اتصل بنا' : 'Contactez-Nous'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {isAr
              ? 'نحن هنا لمساعدتك. لا تتردد في الاتصال بنا لأي استفسار بخصوص عطورنا أو للحصول على استشارة مخصصة.'
              : "Nous sommes là pour vous aider. N'hésitez pas à nous contacter pour toute question concernant nos fragrances ou pour un conseil personnalisé."}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-xl p-8"
          >
            <h2 className="text-2xl font-serif font-semibold text-luxury-dark mb-6">
              {isAr ? 'أرسل لنا رسالة' : 'Envoyez-nous un message'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isAr ? 'الاسم الكامل *' : 'Nom complet *'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                    placeholder={isAr ? 'اسمك' : 'Votre nom'}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isAr ? 'البريد الإلكتروني *' : 'Email *'}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                    placeholder={isAr ? 'بريدك الإلكتروني' : 'votre@email.com'}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isAr ? 'الهاتف' : 'Téléphone'}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                    placeholder={isAr ? '+212 6XX XXX XXX' : '+212 6XX XXX XXX'}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isAr ? 'الموضوع *' : 'Sujet *'}
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                  >
                    <option value="">{isAr ? 'اختر موضوعاً' : 'Choisir un sujet'}</option>
                    <option value="Commande">{isAr ? 'طلب' : 'Commande'}</option>
                    <option value="Conseil personnalisé">{isAr ? 'استشارة مخصصة' : 'Conseil personnalisé'}</option>
                    <option value="Information produit">{isAr ? 'معلومات عن المنتج' : 'Information produit'}</option>
                    <option value="Service client">{isAr ? 'خدمة العملاء' : 'Service client'}</option>
                    <option value="Autre">{isAr ? 'آخر' : 'Autre'}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isAr ? 'الرسالة *' : 'Message *'}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                  placeholder={isAr ? 'صف طلبك...' : 'Décrivez votre demande...'}
                ></textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary hover:shadow-xl transform transition-all duration-300"
              >
                {isAr ? 'إرسال الرسالة' : 'Envoyer le message'}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-white rounded-lg shadow-xl p-8">
              <h2 className="text-2xl font-serif font-semibold text-luxury-dark mb-6">
                {isAr ? 'معلومات الاتصال' : 'Informations de contact'}
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-luxury-dark mb-1">{isAr ? 'الهاتف' : 'Téléphone'}</h3>
                    <p className="text-gray-600">+212 655 561 692</p>
                    <p className="text-sm text-gray-500">{isAr ? 'الإثنين - السبت: 09:00 - 19:00' : 'Lun - Sam: 9h00 - 19h00'}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-luxury-dark mb-1">{isAr ? 'البريد الإلكتروني' : 'Email'}</h3>
                    <p className="text-gray-600">contact@mazaliparfums.ma</p>
                    <p className="text-sm text-gray-500">Réponse sous 24h</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-luxury-dark mb-1">{isAr ? 'إنستغرام' : 'Instagram'}</h3>
                    <a 
                      href="https://www.instagram.com/mazali_parfums/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-luxury-gold hover:text-luxury-dark transition-colors duration-300"
                    >
                      @mazali_parfums
                    </a>
                    <p className="text-sm text-gray-500">{isAr ? 'تابع أحدث أخبارنا' : 'Suivez nos actualités'}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-luxury-dark mb-1">{isAr ? 'واتساب' : 'WhatsApp'}</h3>
                    <a 
                      href="https://wa.me/212655561692" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-luxury-gold hover:text-luxury-dark transition-colors duration-300"
                    >
                      +212 655 561 692
                    </a>
                    <p className="text-sm text-gray-500">{isAr ? 'رد سريع' : 'Réponse rapide'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-lg shadow-xl p-8">
              <h2 className="text-2xl font-serif font-semibold text-luxury-dark mb-6">
                {isAr ? 'الأسئلة الشائعة' : 'Questions fréquentes'}
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-luxury-dark mb-2">{isAr ? 'التوصيل' : 'Livraison'}</h3>
                  <p className="text-gray-600 text-sm">{isAr ? 'توصيل مجاني ابتداءً من 300 درهم' : 'Livraison gratuite à partir de 300 DH'}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-luxury-dark mb-2">{isAr ? 'الدفع' : 'Paiement'}</h3>
                  <p className="text-gray-600 text-sm">{isAr ? 'الدفع عند التسليم أو عن طريق التحويل' : 'Paiement à la livraison ou par virement'}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-luxury-dark mb-2">{isAr ? 'استشارة مخصصة' : 'Conseil personnalisé'}</h3>
                  <p className="text-gray-600 text-sm">{isAr ? 'استشارة مجانية لاختيار عطرك' : 'Consultation gratuite pour choisir votre fragrance'}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
