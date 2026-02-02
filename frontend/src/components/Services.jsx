import { motion } from 'framer-motion';
import { Monitor, User, Trophy, Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Services = () => {
  const { t } = useLanguage();
  const services = t('services.items');

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  const icons = [Monitor, User, Trophy];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderFeatures = (features) => {
    if (!features) return null;
    return features.map((feature, fIndex) => (
      <li 
        key={fIndex}
        className="flex items-center gap-3 font-body text-sm text-white/60"
      >
        <Check className="w-4 h-4 text-accent flex-shrink-0" />
        {feature}
      </li>
    ));
  };

  const renderService = (service, index) => {
    const Icon = icons[index % icons.length];
    
    return (
      <motion.div
        key={index}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.15 }}
        variants={fadeUpVariant}
        className="group relative bg-[#0F0F0F] border border-white/5 hover:border-accent/30 transition-colors duration-500 overflow-hidden"
        data-testid={`service-${index}`}
      >
        <div className="h-1 bg-accent/50 group-hover:bg-accent transition-colors duration-300" />

        <div className="p-8 md:p-10">
          <div className="w-14 h-14 flex items-center justify-center bg-accent/10 border border-accent/20 mb-8 group-hover:bg-accent/20 transition-colors duration-300">
            <Icon className="w-7 h-7 text-accent" />
          </div>

          <h3 className="font-heading text-2xl font-bold tracking-tight text-white uppercase mb-4">
            {service.title}
          </h3>

          <p className="font-body text-white/50 leading-relaxed mb-8">
            {service.description}
          </p>

          <ul className="space-y-3 mb-8">
            {renderFeatures(service.features)}
          </ul>

          <button
            onClick={scrollToContact}
            className="flex items-center gap-2 font-body text-sm tracking-wide text-accent hover:text-white uppercase transition-colors duration-300"
            data-testid={`service-cta-${index}`}
          >
            {t('hero.cta')}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <section 
      id="services" 
      className="relative py-24 md:py-32 bg-[#050505]"
      data-testid="services-section"
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none noise-texture" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          variants={fadeUpVariant}
          className="mb-16 md:mb-20"
        >
          <span className="font-body text-xs tracking-[0.3em] text-accent uppercase">
            {t('services.title')}
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white uppercase mt-2">
            {t('services.subtitle')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {Array.isArray(services) && services.map(renderService)}
        </div>
      </div>
    </section>
  );
};
