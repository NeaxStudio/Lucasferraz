import { motion } from 'framer-motion';
import { Award, Target, Shield, TrendingUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const About = () => {
  const { t } = useLanguage();
  const credentials = t('about.credentials');

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  const icons = [Award, Target, Shield, TrendingUp];

  return (
    <section 
      id="about" 
      className="relative py-24 md:py-32 bg-[#050505]"
      data-testid="about-section"
    >
      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none noise-texture" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column - Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            variants={fadeUpVariant}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1614367674345-f414b2be3e5b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwzfHxwZXJzb25hbCUyMHRyYWluZXIlMjBneW0lMjBkYXJrJTIwbW9vZHklMjBmaXRuZXNzfGVufDB8fHx8MTc3MDA1ODE5OXww&ixlib=rb-4.1.0&q=85"
                alt="Lucas Ferraz"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                data-testid="about-image"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
              
              {/* Accent Frame */}
              <div className="absolute top-4 left-4 right-4 bottom-4 border border-accent/20 pointer-events-none" />
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Section Label */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              variants={fadeUpVariant}
              className="mb-8"
            >
              <span className="font-body text-xs tracking-[0.3em] text-accent uppercase">
                {t('about.title')}
              </span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white uppercase mt-2">
                {t('about.subtitle')}
              </h2>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              variants={fadeUpVariant}
              className="font-body text-base md:text-lg text-white/60 leading-relaxed mb-8"
              data-testid="about-bio"
            >
              {t('about.bio')}
            </motion.p>

            {/* Philosophy */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              variants={fadeUpVariant}
              className="bg-[#0F0F0F] border border-white/5 p-6 md:p-8 mb-10"
              data-testid="about-philosophy"
            >
              <h3 className="font-heading text-lg tracking-tight text-white uppercase mb-3">
                {t('about.philosophy.title')}
              </h3>
              <p className="font-body text-white/50 leading-relaxed">
                {t('about.philosophy.text')}
              </p>
            </motion.div>

            {/* Credentials */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              variants={fadeUpVariant}
              className="grid grid-cols-2 gap-4"
            >
              {Array.isArray(credentials) && credentials.map((credential, index) => {
                const Icon = icons[index % icons.length];
                return (
                  <div 
                    key={index}
                    className="flex items-start gap-3 p-4 bg-[#0F0F0F]/50 border border-white/5 hover:border-accent/30 transition-colors duration-300"
                    data-testid={`credential-${index}`}
                  >
                    <Icon className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-white/70">{credential}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
