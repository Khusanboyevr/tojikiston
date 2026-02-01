import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import './i18n';
import Background from './components/Background';
import {
  Users, MapPin, Languages, Heart, Mountain,
  UtensilsCrossed, Camera, History, Globe,
  ChevronRight, ArrowRight, Star, Palette
} from 'lucide-react';

import tajikRuralLife from './assets/tajik_rural_life.png';
import tajikPeople from './assets/tajik_people_portrait.png';
import tajikFood from './assets/tajik_food_table.png';
import tajikMountains from './assets/tajik_mountains_landscape_retry.png';

const MotionSection = ({ children, className, id, style }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className={className}
    style={style}
  >
    {children}
  </motion.section>
);

const App = () => {
  const { t, i18n } = useTranslation();
  const [showSplash, setShowSplash] = useState(true);
  const [theme, setTheme] = useState('default');

  const themes = [
    { id: 'default', color: '#ffb224', name: 'Gold' },
    { id: 'emerald', color: '#10b981', name: 'Emerald' },
    { id: 'sunset', color: '#ef4444', name: 'Sunset' },
    { id: 'royal', color: '#6366f1', name: 'Royal' }
  ];

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className={`app ${theme !== 'default' ? `theme-${theme}` : ''}`}>
      <Background />

      {/* Splash Screen */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            className="splash"
            exit={{ y: "-100%", transition: { duration: 1, ease: [0.85, 0, 0.15, 1] } }}
          >
            <div style={{ textAlign: 'center', zIndex: 10 }}>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{ fontSize: '5rem', marginBottom: '20px', letterSpacing: '2px' }}
              >
                {t('splash_title')}
              </motion.h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100px' }}
                transition={{ delay: 0.5, duration: 1 }}
                style={{ height: '4px', background: 'var(--gold)', margin: '0 auto 40px' }}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-gold"
                onClick={() => setShowSplash(false)}
              >
                {t('splash_btn')} <ChevronRight style={{ marginLeft: '10px', verticalAlign: 'middle' }} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <nav className="glass" style={{
        position: 'fixed', top: 20, left: '50%', transform: 'translateX(-50%)',
        width: '95%', maxWidth: '1200px', padding: '10px 30px', zIndex: 1000,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <h2 style={{ fontSize: '1.5rem', color: 'var(--gold)' }}>TJK</h2>

        <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
          <a href="#tarix" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>{t('nav_history')}</a>
          <a href="#geografiya" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>{t('nav_nature')}</a>
          <a href="#madaniyat" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>{t('nav_culture')}</a>
          <a href="#ovqatlar" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>{t('nav_food')}</a>
        </div>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          {/* Theme Switcher */}
          <div style={{ display: 'flex', gap: '8px', marginRight: '15px' }}>
            {themes.map(th => (
              <button
                key={th.id}
                onClick={() => setTheme(th.id)}
                style={{
                  width: '20px', height: '20px', borderRadius: '50%',
                  background: th.color, border: theme === th.id ? '2px solid white' : 'none',
                  cursor: 'pointer', transition: '0.3s'
                }}
                title={th.name}
              />
            ))}
          </div>

          {/* Language Switcher */}
          <select
            onChange={(e) => changeLanguage(e.target.value)}
            value={i18n.language}
            style={{
              background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid var(--glass-border)',
              borderRadius: '8px', padding: '5px 10px', cursor: 'pointer', outline: 'none'
            }}
          >
            <option value="tg">TJ</option>
            <option value="uz">UZ</option>
            <option value="ru">RU</option>
          </select>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{
        height: '100vh',
        backgroundImage: `linear-gradient(to bottom, rgba(2,6,23,0.3), rgba(2,6,23,0.9)), url(${tajikMountains})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '900px', padding: '0 20px' }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{ fontSize: '5rem', lineHeight: 1.1, marginBottom: '20px' }}
          >
            {t('hero_title').split(' TOJIKISTON')[0]} <br /><span style={{ color: 'var(--gold)' }}>TOJIKISTON</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            style={{ fontSize: '1.4rem', color: 'var(--text-muted)', marginBottom: '40px' }}
          >
            {t('hero_subtitle')}
          </motion.p>
        </div>
      </div>

      {/* Tarix Section */}
      <MotionSection id="tarix" className="grid grid-2">
        <div className="img-container">
          <img src={tajikRuralLife} alt="Tajik History" />
        </div>
        <div>
          <h4 style={{ color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '10px' }}>{t('history_subtitle')}</h4>
          <h2 className="section-title" style={{ textAlign: 'left', fontSize: '3rem', marginBottom: '30px' }}>{t('history_title')}</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '20px' }}>
            {t('history_desc')}
          </p>
          <div className="glass" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
              <History color="var(--gold)" size={30} />
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{t('history_somoni')}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{t('history_somoni_desc')}</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '20px' }}>
              <Globe color="var(--gold)" size={30} />
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{t('history_ind')}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{t('history_ind_desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* Geografiya Section */}
      <MotionSection id="geografiya" style={{ background: 'rgba(255,255,255,0.03)', width: '100%', maxWidth: 'none' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h4 style={{ color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '10px' }}>{t('nature_subtitle')}</h4>
            <h2 className="section-title">{t('nature_title')}</h2>
          </div>
          <div className="grid grid-3">
            {[
              {
                icon: <Mountain />,
                title: t('nature_peak'),
                desc: t('nature_peak_desc')
              },
              {
                icon: <Globe />,
                title: t('nature_water'),
                desc: t('nature_water_desc')
              },
              {
                icon: <Star />,
                title: t('nature_climate'),
                desc: t('nature_climate_desc')
              }
            ].map((item, i) => (
              <div key={i} className="glass" style={{ textAlign: 'center' }}>
                <div style={{
                  width: '70px', height: '70px', borderRadius: '50%', background: 'rgba(255,178,36,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
                  color: 'var(--gold)'
                }}>
                  {item.icon}
                </div>
                <h3 style={{ marginBottom: '15px' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* Aholi va Madaniyat */}
      <MotionSection id="madaniyat" className="grid grid-2">
        <div>
          <h4 style={{ color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '10px' }}>{t('culture_subtitle')}</h4>
          <h2 className="section-title" style={{ textAlign: 'left', fontSize: '3rem', marginBottom: '30px' }}>{t('culture_title')}</h2>
          <div className="grid grid-2" style={{ gap: '20px' }}>
            <div className="glass" style={{ padding: '20px' }}>
              <Users color="var(--gold)" style={{ marginBottom: '10px' }} />
              <h3>{t('culture_pop')}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{t('culture_pop_desc')}</p>
            </div>
            <div className="glass" style={{ padding: '20px' }}>
              <Languages color="var(--gold)" style={{ marginBottom: '10px' }} />
              <h3>{t('culture_lang')}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{t('culture_lang_desc')}</p>
            </div>
          </div>
          <p style={{ marginTop: '30px', fontSize: '1.1rem' }}>
            {t('culture_hospitality')}
          </p>
        </div>
        <div className="img-container">
          <img src={tajikPeople} alt="Tajik Culture" />
        </div>
      </MotionSection>

      {/* Taomlar Gallery */}
      <MotionSection id="ovqatlar">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h4 style={{ color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '10px' }}>{t('food_subtitle')}</h4>
          <h2 className="section-title">{t('food_title')}</h2>
        </div>
        <div className="grid grid-2" style={{ alignItems: 'center' }}>
          <div className="img-container" style={{ height: '500px' }}>
            <img src={tajikFood} alt="Tajik Dish" />
          </div>
          <div className="grid" style={{ gap: '20px' }}>
            {[
              { name: t('food_osh'), desc: t('food_osh_desc') },
              { name: t('food_qurutob'), desc: t('food_qurutob_desc') },
              { name: t('food_shurbo'), desc: t('food_shurbo_desc') }
            ].map((food, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 10 }}
                className="glass"
                style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <div>
                  <h3>{food.name}</h3>
                  <p style={{ color: 'var(--text-muted)' }}>{food.desc}</p>
                </div>
                <ArrowRight color="var(--gold)" />
              </motion.div>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* Footer */}
      <footer style={{
        padding: '80px 20px', textAlign: 'center', background: 'rgba(2,6,23,0.8)',
        borderTop: '1px solid rgba(255,255,255,0.05)'
      }}>
        <h2 style={{ fontSize: '2.5rem', color: 'var(--gold)', marginBottom: '20px' }}>TJK</h2>
        <p style={{ maxWidth: '600px', margin: '0 auto 40px', color: 'var(--text-muted)' }}>
          {t('footer_text')}
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '40px' }}>
          {['Instagram', 'Telegram', 'Twitter'].map(s => <a key={s} href="#" style={{ color: 'white', textDecoration: 'none' }}>{s}</a>)}
        </div>
        <p style={{ opacity: 0.5 }}>{t('footer_copy')}</p>
      </footer>
    </div>
  );
};

export default App;
