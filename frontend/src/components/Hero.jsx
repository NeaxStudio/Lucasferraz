import { motion } from 'framer-motion';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Hero = () => {
  const { t } = useLanguage();

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1613845205719-8c87760ab728?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwyfHxwZXJzb25hbCUyMHRyYWluZXIlMjBneW0lMjBkYXJrJTIwbW9vZHklMjBmaXRuZXNzfGVufDB8fHx8MTc3MDA1ODE5OXww&ixlib=rb-4.1.0&q=85')`,
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/50" />
      </div>

      {/* Noise Texture */}
      <div className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none noise-texture" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 py-32 pt-40">
        <div className="max-w-3xl">
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-sm md:text-base tracking-[0.3em] text-accent uppercase mb-4"
            data-testid="hero-subtitle"
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white uppercase leading-[0.85] mb-2"
            data-testid="hero-name"
          >
            LUCAS
            <br />
            <span className="text-white/90">FERRAZ</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-heading text-xl md:text-2xl tracking-tight text-white/70 uppercase mt-6 mb-8"
            data-testid="hero-tagline"
          >
            {t('hero.tagline')}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-body text-base md:text-lg text-white/50 max-w-xl leading-relaxed mb-12"
            data-testid="hero-description"
          >
            {t('hero.description')}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={scrollToContact}
              className="group inline-flex items-center gap-3 bg-accent hover:bg-blue-600 text-white px-8 py-4 uppercase tracking-[0.15em] font-bold text-sm transition-all duration-300 hover:tracking-[0.2em]"
              data-testid="hero-cta-primary"
            >
              <MessageCircle size={18} />
              {t('hero.cta')}
            </button>
            <button
              onClick={scrollToAbout}
              className="inline-flex items-center gap-3 bg-transparent border border-white/20 hover:bg-white hover:text-[#050505] text-white px-8 py-4 uppercase tracking-[0.15em] font-bold text-sm transition-all duration-300"
              data-testid="hero-cta-secondary"
            >
              {t('nav.about')}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.button
          onClick={scrollToAbout}
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors duration-300"
          data-testid="scroll-indicator"
        >
          <span className="font-body text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown size={20} />
        </motion.button>
      </motion.div>

      {/* Side Accent Line */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.8 }}
        className="absolute left-6 md:left-12 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-accent/50 to-transparent origin-top hidden md:block"
      />
    </section>
  );
};
