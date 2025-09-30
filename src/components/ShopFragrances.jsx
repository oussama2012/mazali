import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';

const ShopFragrances = () => {
  const { lang } = useLang();
  const isAr = lang === 'ar';
  const fragrances = [
    {
      id: 1,
      name: "L'Art de Vivre",
      price: "€75.00",
      image: "/pic 3.png",
      description: isAr ? 'تركيبة راقية تجسّد فن العيش' : 'A sophisticated blend embodying the art of living'
    },
    {
      id: 2,
      name: "Essence Royale",
      price: "€68.00",
      image: "/pic 4.png",
      description: isAr ? 'جوهر ملكي بلمسات فاخرة' : 'Royal essence with luxurious undertones'
    },
    {
      id: 3,
      name: "Amber Nights",
      price: "€89.00",
      image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      description: isAr ? 'عنبر دافئ مع توابل فاخرة' : 'Warm amber with exotic spices'
    },
    {
      id: 4,
      name: "Ocean Breeze",
      price: "€72.00",
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      description: isAr ? 'انتعاش بحري مع نوتات محيطية' : 'Aquatic freshness with marine notes'
    },
    {
      id: 5,
      name: "Golden Oud",
      price: "€125.00",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      description: isAr ? 'عود فاخر بلمسات ذهبية' : 'Luxurious oud with golden accents'
    },
    {
      id: 6,
      name: "Vanilla Silk",
      price: "€65.00",
      image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      description: isAr ? 'فانيلا كريمية بلمسات حريرية' : 'Creamy vanilla with silk undertones'
    }
  ];

  const handleProductClick = (product) => {
    const message = encodeURIComponent(
      isAr
        ? `مرحباً، أود الطلب:\nالعطر: ${product.name}\nالثمن: ${product.price}`
        : `Bonjour, I would like to order:\nFragrance: ${product.name}\nPrice: ${product.price}`
    );
    window.open(`https://wa.me/212655561692?text=${message}`, '_blank');
  };

  return (
    <section id="fragrances" className="py-20 bg-white">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-4">
            {isAr ? 'تسوّق عطورنا' : 'Shop Our Fragrances'}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {isAr
              ? 'استكشف تشكيلتنا المختارة من العطور الفاخرة، المصنوعة من أفضل المكوّنات لتبتكر عطرك المميز.'
              : 'Explore our curated collection of premium fragrances, each crafted with the finest ingredients to create your perfect signature scent.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fragrances.map((fragrance, index) => (
            <motion.div
              key={fragrance.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onClick={() => handleProductClick(fragrance)}
            >
              <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <img
                    src={fragrance.image}
                    alt={fragrance.name}
                    className="w-full h-80 object-contain group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
                  
                  {/* Quick View Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="btn-primary transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      {isAr ? 'نظرة سريعة' : 'Quick View'}
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-serif font-semibold text-luxury-dark mb-2">
                    {fragrance.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {fragrance.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-luxury-gold">
                      {fragrance.price}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-luxury-gold hover:text-luxury-dark transition-colors duration-300"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="btn-secondary hover:scale-105 transform transition-all duration-300">
            {isAr ? 'عرض جميع العطور' : 'View All Fragrances'}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ShopFragrances;
