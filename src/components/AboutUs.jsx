import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../context/LangContext';

const AboutUs = () => {
  const { lang } = useLang();
  const isAr = lang === 'ar';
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
            {isAr ? 'نبذة عن مزالي للعطور' : 'À Propos de Mazali Parfums'}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {isAr
              ? 'اكتشف القصة والشغف اللذين يحرّكان دار عطورنا، المكرّسة لفن ابتكار روائح استثنائية عبر الأجيال.'
              : "Découvrez l'histoire et la passion qui animent notre maison de parfumerie, dédiée à l'art de créer des fragrances d'exception depuis des générations."}
          </p>
        </motion.div>

        {/* Hero Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-20"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-semibold text-luxury-dark">
              {isAr ? 'قصتنا' : 'Notre Histoire'}
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {isAr
                ? 'تأسست مزالي للعطور بشغف راسخ بفن صناعة العطور، وأصبحت مرجعاً في عالم الروائح الفاخرة. بدأ مشوارنا برؤية بسيطة وطموحة: ابتكار عطور تحكي قصة وتثير المشاعر وتبقى في الذاكرة.'
                : "Fondée avec une passion inébranlable pour l'art de la parfumerie, Mazali Parfums s'est établie comme une référence dans l'univers des fragrances de luxe. Notre voyage a commencé avec une vision simple mais ambitieuse : créer des parfums qui racontent une histoire, évoquent des émotions et marquent les mémoires."}
            </p>
            <p className="text-gray-600 leading-relaxed">
              {isAr
                ? 'كل عطر من مجموعتنا هو ثمرة خبرة حرفية متوارثة تجمع بين التقليد والابتكار لنقدّم إبداعات فريدة وراقية.'
                : "Chaque fragrance de notre collection est le fruit d'un savoir-faire artisanal transmis de génération en génération, alliant tradition et innovation pour offrir des créations uniques et raffinées."}
            </p>
          </div>
          <div className="relative">
            <img 
              src="/À Propos.png" 
              alt="Mazali Parfums - À Propos" 
              className="w-full h-96 object-contain rounded-lg shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/20 to-transparent rounded-lg"></div>
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-serif font-semibold text-luxury-dark text-center mb-12">
            {isAr ? 'قيمنا' : 'Nos Valeurs'}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-xl p-8 text-center">
              <div className="w-16 h-16 bg-luxury-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-dark mb-4">{isAr ? 'التميّز' : 'Excellence'}</h3>
              <p className="text-gray-600">
                {isAr
                  ? 'نلتزم بأعلى معايير الجودة في كل جانب من جوانب ابتكار عطورنا.'
                  : 'Nous nous engageons à maintenir les plus hauts standards de qualité dans chaque aspect de notre création parfumée.'}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-xl p-8 text-center">
              <div className="w-16 h-16 bg-luxury-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-dark mb-4">{isAr ? 'الشغف' : 'Passion'}</h3>
              <p className="text-gray-600">
                {isAr
                  ? 'يُوجّه حبّنا لفن العطور كل قرار ويُلهم كل إبداع نقدّمه.'
                  : "Notre amour pour l'art de la parfumerie guide chaque décision et inspire chaque création que nous proposons."}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-xl p-8 text-center">
              <div className="w-16 h-16 bg-luxury-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold text-luxury-dark mb-4">{isAr ? 'التقاليد' : 'Tradition'}</h3>
              <p className="text-gray-600">
                {isAr
                  ? 'نحترم التقنيات التقليدية في صناعة العطور مع احتضان الابتكار الحديث.'
                  : "Nous honorons les techniques traditionnelles de parfumerie tout en embrassant l'innovation moderne."}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Collections Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-serif font-semibold text-luxury-dark text-center mb-12">
            {isAr ? 'مجموعاتنا' : 'Nos Collections'}
          </h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <img 
                src="/pack femme.jpg" 
                alt="Collection Femme" 
                className="w-full h-64 object-contain"
              />
              <div className="p-8">
                <h3 className="text-2xl font-serif font-semibold text-luxury-dark mb-4">
                  {isAr ? 'مجموعة النساء' : 'Collection Femme'}
                </h3>
                <p className="text-gray-600 mb-6">
                  {isAr
                    ? 'تشكيلة راقية من العطور النسائية تجمع بين الأناقة والجاذبية. تحتفي كل رائحة بجمال المرأة العصرية ورقيّها.'
                    : 'Une sélection raffinée de fragrances féminines, alliant élégance et sensualité. Chaque parfum de cette collection célèbre la beauté et la sophistication de la femme moderne.'}
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500">• Rose Éternelle - {isAr ? 'نفحات زهرية رقيقة' : 'Notes florales délicates'}</p>
                  <p className="text-sm text-gray-500">• Jasmin Royal - {isAr ? 'عبير آسِر' : 'Fragrance envoûtante'}</p>
                  <p className="text-sm text-gray-500">• Vanille Précieuse - {isAr ? 'نعومة شرقية' : 'Douceur orientale'}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <img 
                src="/pack homme.jpg" 
                alt="Collection Homme" 
                className="w-full h-64 object-contain"
              />
              <div className="p-8">
                <h3 className="text-2xl font-serif font-semibold text-luxury-dark mb-4">
                  {isAr ? 'مجموعة الرجال' : 'Collection Homme'}
                </h3>
                <p className="text-gray-600 mb-6">
                  {isAr
                    ? 'عطور رجالية قوية ومميزة صُمِّمت للرجل الذي يقدّر الروائح ذات الطابع الخاص والاستثنائي.'
                    : "Des fragrances masculines puissantes et distinguées, conçues pour l'homme qui apprécie les parfums de caractère et d'exception."}
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500">• Oud Noir - {isAr ? 'كثافة شرقية' : 'Intensité orientale'}</p>
                  <p className="text-sm text-gray-500">• Bergamot Intense - {isAr ? 'انتعاش متوسطي' : 'Fraîcheur méditerranéenne'}</p>
                  <p className="text-sm text-gray-500">• Amber Masculin - {isAr ? 'دفء خشبي' : 'Chaleur boisée'}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Craftsmanship Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-lg shadow-xl p-12 mb-20"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif font-semibold text-luxury-dark mb-6">
                {isAr ? 'فن الإبداع' : "L'Art de la Création"}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {isAr
                  ? 'كل عطر من مزالي للعطور يولد من عملية إبداع دقيقة حيث يلتقي الإلهام بالخبرة التقنية. يختار خبراؤنا أجود المواد من ورد بلغاريا إلى توابل الشرق.'
                  : "Chaque fragrance Mazali Parfums naît d'un processus créatif minutieux, où l'inspiration rencontre l'expertise technique. Nos maîtres parfumeurs sélectionnent avec soin les matières premières les plus nobles, des roses de Bulgarie aux épices d'Orient."}
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                {isAr
                  ? 'قد يستغرق إنشاء العطر شهوراً وربما سنوات للوصول إلى التوازن المثالي بين نوتات البداية والوسط والخاتمة. هذا الصبر والعناية بالتفاصيل يجعل كل عطر عملاً فنياً فريداً.'
                  : "Le processus de création peut prendre des mois, voire des années, pour atteindre l'équilibre parfait entre les notes de tête, de cœur et de fond. Cette patience et cette attention aux détails font de chaque parfum une œuvre d'art olfactive unique."}
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-serif font-bold text-luxury-gold mb-2">100+</div>
                  <p className="text-sm text-gray-600">{isAr ? 'مكوّنات طبيعية' : 'Essences naturelles'}</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-serif font-bold text-luxury-gold mb-2">6</div>
                  <p className="text-sm text-gray-600">{isAr ? 'أشهر من النضج' : 'Mois de maturation'}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/L'Art de la Création 1.png" 
                alt="L'Art de la Création 1" 
                className="w-full h-48 object-contain rounded-lg shadow-lg"
              />
              <img 
                src="/L'Art de la Création 2.png" 
                alt="L'Art de la Création 2" 
                className="w-full h-48 object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-luxury-gold/10 to-luxury-cream/20 rounded-lg p-12"
        >
          <h2 className="text-3xl font-serif font-semibold text-luxury-dark mb-6">
            {isAr ? 'رسالتنا' : 'Notre Mission'}
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
            {isAr
              ? '"في مزالي للعطور، نؤمن بأن لكل شخص الحق في عطر يعكس شخصيته الفريدة. رسالتنا هي ابتكار عطور استثنائية ترافق عملاءنا في أجمل لحظاتهم، مع تجربة حسية لا تُنسى وخدمة شخصية عالية الجودة."'
              : '"Chez Mazali Parfums, nous croyons que chaque personne mérite de porter une fragrance qui reflète sa personnalité unique. Notre mission est de créer des parfums d\'exception qui accompagnent nos clients dans leurs moments les plus précieux, en leur offrant une expérience olfactive inoubliable et un service personnalisé de haute qualité."'}
          </p>
          <motion.a
            href="https://wa.me/212655561692?text=Bonjour,%20j'aimerais%20en%20savoir%20plus%20sur%20vos%20fragrances"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block btn-primary hover:shadow-xl transform transition-all duration-300"
          >
            {isAr ? 'اكتشف عطورنا' : 'Découvrez nos fragrances'}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
