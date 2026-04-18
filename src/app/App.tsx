import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Phone, MapPin, Clock, Star, Menu, X, Sun, Moon } from 'lucide-react';
import logoImg from "../imports/481483913_1221505959502231_2616596360933900112_n.jpg";

type Language = 'hy' | 'en' | 'ru';

const translations = {
  hy: {
    nav: {
      home: 'Գլխավոր',
      about: 'Մեր Մասին',
      services: 'Ծառայություններ',
      reviews: 'Կարծիքներ',
      contact: 'Կապ',
    },
    hero: {
      title: 'Ճշգրիտ ատամնաբուժություն',
      subtitle: 'Ժպիտի նոր չափանիշ',
      description: 'Պրեմիում որակի ատամնաբուժական խնամք 24/7 հասանելիությամբ Երևանում',
      cta1: 'Ամրագրել Այց',
      cta2: 'Զանգահարել Հիմա',
    },
    about: {
      title: 'Խնամք Որին Կարող եք Վստահել',
      desc1: 'AO Dental Clinic-ը առաջատար ատամնաբուժական կլինիկա է Երևանում, որտեղ նորագույն տեխնոլոգիան հանդիպում է անբասիր հմտությանը:',
      desc2: 'Մեր թիմը նվիրված է մատուցել անհատական խնամք բարձրագույն մակարդակի պրոֆեսիոնալիզմով, ապահովելով յուրաքանչյուր այցի լավագույն փորձը:',
      desc3: '24/7 հասանելիությամբ, մենք միշտ այստեղ ենք ձեր ժպիտը պահպանելու համար:',
    },
    services: {
      title: 'Մեր Ծառայությունները',
      service1: {
        title: 'Ընդհանուր Ատամնաբուժություն',
        desc: 'Համապարփակ խնամք ատամների առողջության համար',
        price: 'սկսած 20,000 ֏',
      },
      service2: {
        title: 'Կոսմետիկ Ատամնաբուժություն',
        desc: 'Փոխակերպեք ձեր ժպիտը մեր էսթետիկ խնամքով',
        price: 'սկսած 35,000 ֏',
      },
      service4: {
        title: 'Ատամների Իմպլանտներ',
        desc: 'Ժամանակակից իմպլանտային լուծումներ',
        price: 'սկսած 120,000 ֏',
      },
      service5: {
        title: 'Սպիտակեցում և Էսթետիկա',
        desc: 'Պրոֆեսիոնալ սպիտակեցում և գեղագիտական խնամք',
        price: 'սկսած 45,000 ֏',
      },
    },
    why: {
      title: 'Ինչու Ընտրել Մեզ',
      reason1: '5 Աստղանի Վարկանիշ',
      reason2: 'Առաջադեմ Տեխնոլոգիա',
      reason3: '24/7 Հասանելիություն',
      reason4: 'Հիվանդակենտրոն Խնամք',
    },
    reviews: {
      title: 'Այն Ինչ Մեր Հաճախորդները Ասում Են',
      review1: {
        text: 'Վայր, որտեղ սերը և խնամքը երբեք չեն պակասում ❤️',
        author: 'Անի Պետրոսյան',
      },
      review2: {
        text: '100% վստահություն ատամների առողջության համար',
        author: 'Արման Գևորգյան',
      },
      review3: {
        text: 'Լավագույն ատամնաբուժական փորձը Երևանում',
        author: 'Մարիամ Հակոբյան',
      },
    },
    contact: {
      title: 'Կապվեք Մեզ Հետ',
      address: '43 Պուշկինի փողոց, Երևան 0002',
      phone: '041 712171',
      open247: 'Բաց 24 Ժամ',
      callNow: 'Զանգահարել Հիմա',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      reviews: 'Reviews',
      contact: 'Contact',
    },
    hero: {
      title: 'Precision Dentistry.',
      subtitle: 'Redefined.',
      description: 'Premium dental care with 24/7 availability in Yerevan',
      cta1: 'Book Appointment',
      cta2: 'Call Now',
    },
    about: {
      title: 'Care You Can Trust',
      desc1: 'AO Dental Clinic is a leading dental facility in Yerevan where cutting-edge technology meets impeccable expertise.',
      desc2: 'Our team is dedicated to delivering personalized care with the highest level of professionalism, ensuring your best experience at every visit.',
      desc3: 'With 24/7 availability, we\'re always here to keep your smile bright.',
    },
    services: {
      title: 'Our Services',
      service1: {
        title: 'General Dentistry',
        desc: 'Comprehensive care for optimal dental health',
        price: 'from AMD 20,000',
      },
      service2: {
        title: 'Cosmetic Dentistry',
        desc: 'Transform your smile with our aesthetic treatments',
        price: 'from AMD 35,000',
      },
      service4: {
        title: 'Dental Implants',
        desc: 'Advanced implant solutions for missing teeth',
        price: 'from AMD 120,000',
      },
      service5: {
        title: 'Whitening & Aesthetics',
        desc: 'Professional whitening and aesthetic procedures',
        price: 'from AMD 45,000',
      },
    },
    why: {
      title: 'Why Choose Us',
      reason1: '5-Star Rated',
      reason2: 'Advanced Technology',
      reason3: '24/7 Availability',
      reason4: 'Patient-First Care',
    },
    reviews: {
      title: 'What Our Patients Say',
      review1: {
        text: 'A place where love and care are never lacking ❤️',
        author: 'Ani Petrosyan',
      },
      review2: {
        text: '100% trust for dental health',
        author: 'Arman Gevorgyan',
      },
      review3: {
        text: 'The best dental experience in Yerevan',
        author: 'Mariam Hakobyan',
      },
    },
    contact: {
      title: 'Get In Touch',
      address: '43 Pushkin St, Yerevan 0002',
      phone: '041 712171',
      open247: 'Open 24 Hours',
      callNow: 'Call Now',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      about: 'О Нас',
      services: 'Услуги',
      reviews: 'Отзывы',
      contact: 'Контакты',
    },
    hero: {
      title: 'Точная Стоматология.',
      subtitle: 'Переосмыслена.',
      description: 'Премиум стоматологическая помощь 24/7 в Ереване',
      cta1: 'Записаться',
      cta2: 'Позвонить',
    },
    about: {
      title: 'Забота, Которой Можно Доверять',
      desc1: 'AO Dental Clinic - ведущая стоматологическая клиника в Ереване, где передовые технологии встречаются с безупречным профессионализмом.',
      desc2: 'Наша команда посвящена индивидуальному уходу на высшем уровне профессионализма, обеспечивая лучший опыт при каждом посещении.',
      desc3: 'С доступностью 24/7, мы всегда здесь, чтобы сохранить вашу улыбку яркой.',
    },
    services: {
      title: 'Наши Услуги',
      service1: {
        title: 'Общая Стоматология',
        desc: 'Комплексный уход за здоровьем зубов',
        price: 'от 20 000 AMD',
      },
      service2: {
        title: 'Косметическая Стоматология',
        desc: 'Преобразите улыбку эстетическими процедурами',
        price: 'от 35 000 AMD',
      },
      service4: {
        title: 'Имплантация Зубов',
        desc: 'Современные имплантационные решения',
        price: 'от 120 000 AMD',
      },
      service5: {
        title: 'Отбеливание и Эстетика',
        desc: 'Профессиональное отбеливание и эстетические процедуры',
        price: 'от 45 000 AMD',
      },
    },
    why: {
      title: 'Почему Выбирают Нас',
      reason1: '5-Звездный Рейтинг',
      reason2: 'Передовые Технологии',
      reason3: 'Доступность 24/7',
      reason4: 'Забота о Пациенте',
    },
    reviews: {
      title: 'Отзывы Наших Пациентов',
      review1: {
        text: 'Место, где любовь и забота никогда не заканчиваются ❤️',
        author: 'Ани Петросян',
      },
      review2: {
        text: '100% доверие здоровью зубов',
        author: 'Арман Геворгян',
      },
      review3: {
        text: 'Лучший стоматологический опыт в Ереване',
        author: 'Мариам Акопян',
      },
    },
    contact: {
      title: 'Связаться С Нами',
      address: 'ул. Пушкина 43, Ереван 0002',
      phone: '041 712171',
      open247: 'Открыто 24 Часа',
      callNow: 'Позвонить Сейчас',
    },
  },
};

export default function App() {
  const [language, setLanguage] = useState<Language>('hy');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [currentReview, setCurrentReview] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [0.85, 0.95]);
  const logoScale = useTransform(scrollY, [0, 100], [1, 0.85]);

  const t = translations[language];
  const clinicPhotoUrl = 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=80';

  const services = [
    { ...t.services.service1, icon: '🦷' },
    { ...t.services.service2, icon: '✨' },
    { ...t.services.service4, icon: '🔬' },
    { ...t.services.service5, icon: '💎' },
  ];

  const reviews = [
    t.reviews.review1,
    t.reviews.review2,
    t.reviews.review3,
  ];

  const whyReasons = [
    { text: t.why.reason1, icon: '⭐' },
    { text: t.why.reason2, icon: '🔬' },
    { text: t.why.reason3, icon: '🕐' },
    { text: t.why.reason4, icon: '❤️' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('ao-theme');
    if (storedTheme === 'dark') {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('ao-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    const sectionIds = ['hero', 'about', 'services', 'reviews', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.45 }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className={`${isDarkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 text-slate-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-900 dark:text-white overflow-x-hidden">
      {/* Sticky Navigation */}
      <motion.nav
        style={{ opacity: headerOpacity }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-slate-100/90 border-b border-slate-300/80 dark:bg-slate-900/90 dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.button
              onClick={() => scrollToSection('hero')}
              style={{ scale: logoScale }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 group"
            >
              <div className="h-14 w-14 rounded-2xl overflow-hidden border border-slate-300/90 bg-white shadow-xl shadow-blue-500/30 transition-all duration-300 group-hover:shadow-blue-500/45 group-hover:border-blue-400/70 dark:border-white/35 dark:bg-white/20">
                <img
                  src={logoImg}
                  alt="AO Dental Clinic"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </motion.button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center p-1 rounded-full bg-slate-200/90 border border-slate-300/80 shadow-sm dark:bg-white/5 dark:border-white/10">
              {Object.entries(t.nav).map(([key, value]) => {
                const sectionId = key === 'home' ? 'hero' : key;
                const isActive = activeSection === sectionId;
                return (
                  <button
                    key={key}
                    onClick={() => scrollToSection(sectionId)}
                    className={`px-4 py-2 rounded-full text-sm tracking-wide uppercase transition-all duration-300 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-md dark:bg-blue-500/25 dark:text-white dark:ring-1 dark:ring-blue-300/40'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/70 dark:text-white/75 dark:hover:text-white dark:hover:bg-white/10'
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>

            {/* Language + Theme Controls */}
            <div className="hidden md:flex items-center gap-2 bg-white/70 rounded-full p-1 backdrop-blur-md border border-slate-200 dark:bg-white/5 dark:border-white/10">
              <button
                onClick={() => setIsDarkMode((prev) => !prev)}
                className="p-2 rounded-full text-slate-700 hover:bg-slate-200/80 transition-colors dark:text-white/80 dark:hover:bg-white/20"
                aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              {(['hy', 'en', 'ru'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-all duration-300 ${
                    language === lang
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50'
                      : 'text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white'
                  }`}
                >
                  {lang === 'hy' ? '🇦🇲 ՀԱՅ' : lang === 'en' ? '🇬🇧 ENG' : '🇷🇺 РУС'}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-slate-200/80 hover:bg-slate-300/80 transition-colors dark:bg-white/10 dark:hover:bg-white/20"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200 dark:bg-slate-900/95 dark:border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              <button
                onClick={() => setIsDarkMode((prev) => !prev)}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-200/80 text-slate-700 dark:bg-white/10 dark:text-white/80"
              >
                {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
                {isDarkMode ? 'Light mode' : 'Dark mode'}
              </button>
              {Object.entries(t.nav).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(key === 'home' ? 'hero' : key)}
                  className={`block w-full text-left text-sm tracking-wider uppercase transition-colors duration-300 py-2 ${
                    activeSection === (key === 'home' ? 'hero' : key)
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-700 hover:text-blue-500 dark:text-white dark:hover:text-blue-400'
                  }`}
                >
                  {value}
                </button>
              ))}
              <div className="flex gap-2 pt-4">
                {(['hy', 'en', 'ru'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`flex-1 px-3 py-2 rounded-lg text-xs uppercase tracking-wider transition-all duration-300 ${
                      language === lang
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-white/60'
                    }`}
                  >
                    {lang === 'hy' ? '🇦🇲' : lang === 'en' ? '🇬🇧' : '🇷🇺'}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Logo Watermark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.06, scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="w-[360px] h-[360px] rounded-[3rem] overflow-hidden border border-slate-200/40 dark:border-white/10">
            <img src={logoImg} alt="" className="w-full h-full object-cover object-center" />
          </div>
        </motion.div>

        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 animate-pulse" style={{ animationDuration: '4s' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl sm:text-7xl md:text-8xl tracking-tight mb-4">
              {t.hero.title}
            </h1>
            <h2 className="text-4xl sm:text-5xl md:text-6xl text-blue-400 mb-8">
              {t.hero.subtitle}
            </h2>
            <p className="text-lg sm:text-xl text-slate-600 dark:text-white/70 max-w-2xl mx-auto mb-12 tracking-wide">
              {t.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.a
                href="tel:041712171"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full text-white shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-300 backdrop-blur-sm border border-blue-400/20 min-w-[200px]"
              >
                {t.hero.cta1}
              </motion.a>
              <motion.a
                href="tel:041712171"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/70 backdrop-blur-md rounded-full text-slate-800 border border-slate-300 hover:bg-white transition-all duration-300 min-w-[200px] dark:bg-white/10 dark:text-white dark:border-white/20 dark:hover:bg-white/20"
              >
                <Phone className="inline-block mr-2" size={20} />
                {t.hero.cta2}
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
          >
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-2xl dark:bg-white/5 dark:border-white/10">
              <h2 className="text-4xl sm:text-5xl mb-8 text-center lg:text-left">{t.about.title}</h2>
              <div className="space-y-6 text-slate-700 dark:text-white/80 text-lg leading-relaxed">
                <p>{t.about.desc1}</p>
                <p>{t.about.desc2}</p>
                <p className="text-blue-400">{t.about.desc3}</p>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-2xl min-h-[320px] sm:min-h-[420px] lg:min-h-full dark:border-white/10">
              <img
                src={clinicPhotoUrl}
                alt="Modern dental clinic interior"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-sm uppercase tracking-[0.25em] text-blue-200 mb-2">AO Dental</p>
                <p className="text-white text-lg sm:text-xl">Պրոֆեսիոնալ խնամք՝ հանգիստ և ժամանակակից միջավայրում։</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl text-center mb-16"
          >
            {t.services.title}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative h-72 [perspective:1200px]"
              >
                <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  <div className="absolute inset-0 rounded-2xl p-7 border border-slate-200 bg-white/80 backdrop-blur-xl shadow-lg dark:border-white/10 dark:bg-white/5 [backface-visibility:hidden]">
                    <div className="text-5xl mb-4">{service.icon}</div>
                    <h3 className="text-xl mb-3 text-slate-900 dark:text-white">{service.title}</h3>
                    <p className="text-slate-600 dark:text-white/70">{service.desc}</p>
                  </div>

                  <div className="absolute inset-0 rounded-2xl p-7 border border-blue-300 bg-gradient-to-br from-blue-100 to-slate-100 shadow-xl dark:border-blue-400/40 dark:from-blue-500/20 dark:to-slate-900/80 [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col items-center justify-center text-center">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-blue-200/80">Price</p>
                    <p className="text-3xl font-semibold text-blue-700 dark:text-blue-300 mt-2">{service.price}</p>
                    <p className="text-sm text-slate-600 dark:text-white/70 mt-3">Hover to flip back</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl text-center mb-16"
          >
            {t.why.title}
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyReasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-white/90 to-slate-100 backdrop-blur-xl rounded-2xl p-8 border border-slate-200 text-center hover:border-blue-500/50 transition-all duration-300 dark:from-white/10 dark:to-white/5 dark:border-white/10"
              >
                <div className="text-5xl mb-4">{reason.icon}</div>
                <p className="text-lg">{reason.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl text-center mb-16"
          >
            {t.reviews.title}
          </motion.h2>

          <div className="relative bg-white/70 backdrop-blur-xl rounded-3xl p-12 border border-slate-200 min-h-[300px] flex items-center justify-center dark:bg-white/5 dark:border-white/10">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: currentReview === index ? 1 : 0,
                  scale: currentReview === index ? 1 : 0.9,
                }}
                transition={{ duration: 0.5 }}
                className={`absolute inset-0 flex flex-col items-center justify-center p-12 ${
                  currentReview === index ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="fill-yellow-400 text-yellow-400" size={24} />
                  ))}
                </div>
                <p className="text-2xl text-center mb-8 italic">&ldquo;{review.text}&rdquo;</p>
                <p className="text-blue-400 text-lg">— {review.author}</p>
              </motion.div>
            ))}

            {/* Navigation Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentReview === index ? 'bg-blue-500 w-8' : 'bg-slate-300 dark:bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl text-center mb-16"
          >
            {t.contact.title}
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 border border-slate-200 space-y-6 dark:bg-white/5 dark:border-white/10"
            >
              <div className="flex items-start gap-4">
                <MapPin className="text-blue-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl mb-2">Address</h3>
                  <p className="text-slate-600 dark:text-white/70">{t.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-blue-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl mb-2">Phone</h3>
                  <a href="tel:041712171" className="text-slate-600 hover:text-blue-500 transition-colors dark:text-white/70 dark:hover:text-blue-400">
                    {t.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="text-blue-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl mb-2">Hours</h3>
                  <div className="inline-block px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-full">
                    <span className="text-green-400">● </span>
                    <span className="text-slate-800 dark:text-white/90">{t.contact.open247}</span>
                  </div>
                </div>
              </div>

              <motion.a
                href="tel:041712171"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 w-full mt-8 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full text-white shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-300"
              >
                <Phone size={20} />
                {t.contact.callNow}
              </motion.a>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/70 backdrop-blur-xl rounded-3xl overflow-hidden border border-slate-200 h-[400px] lg:h-auto dark:bg-white/5 dark:border-white/10"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3047.8845892468353!2d44.51282607639304!3d40.18249597147608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x406abd1df24d06e9%3A0x3d1479cd0b5bf89!2s43%20Pushkin%20St%2C%20Yerevan%200002%2C%20Armenia!5e0!3m2!1sen!2s!4v1713456789012!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="h-16 w-16 mx-auto mb-6 rounded-2xl overflow-hidden border border-slate-300 bg-white/80 shadow-lg shadow-blue-500/20 dark:border-white/20 dark:bg-white/5">
            <img src={logoImg} alt="AO Dental Clinic" className="h-full w-full object-cover object-center" />
          </div>
          <p className="text-slate-500 dark:text-white/50 text-sm">
            © 2026 AO Dental Clinic. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating Call Button */}
      <motion.a
        href="tel:041712171"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-40 w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-300"
      >
        <Phone className="text-white" size={28} />
      </motion.a>
      </div>
    </div>
  );
}
