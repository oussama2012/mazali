import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LangContext = createContext({ lang: 'fr', setLang: () => {}, t: (k) => k });

const DICT = {
  fr: {
    home: 'Accueil',
    packs: 'Nos Packs',
    about: 'À Propos',
    contact: 'Contact',
    instagramCta: 'Suivez-nous sur Instagram',
    freeDeliveryTitle: 'Livraison Gratuite',
    freeDeliveryText: 'Livraison gratuite partout au Maroc.',
    supportTitle: 'Support Client',
    supportText: 'Support 7j/7 via WhatsApp et téléphone.',
    tryTitle: 'Essai Avant Paiement',
    tryText: 'Essayez votre parfum avec le livreur avant de payer.'
  },
  ar: {
    home: 'الرئيسية',
    packs: 'باقاتنا',
    about: 'من نحن',
    contact: 'اتصل بنا',
    instagramCta: 'تابعونا على إنستغرام',
    freeDeliveryTitle: 'توصيل مجاني',
    freeDeliveryText: 'توصيل مجاني في جميع أنحاء المغرب.',
    supportTitle: 'دعم العملاء',
    supportText: 'دعم متاح 7 أيام/الأسبوع عبر واتساب والهاتف.',
    tryTitle: 'جرّب قبل الدفع',
    tryText: 'يمكنك تجربة العطر مع الموزع قبل الدفع.'
  }
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState('fr');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useMemo(() => (key) => (DICT[lang] && DICT[lang][key]) || key, [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
