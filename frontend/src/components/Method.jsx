import { motion } from 'framer-motion';
import { ClipboardCheck, Calendar, Dumbbell, LineChart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Method = () => {
  const { t } = useLanguage();
  const steps = t('method.steps');

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  const icons = [ClipboardCheck, Calendar, Dumbbell, LineChart];

  return (
    <section 
      id="method" 
      className="relative py-24 md:py-32 bg-[#0A0A0A]"
      data-testid="method-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none noise-texture" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          variants={fadeUpVariant}
          className="mb-16 md:mb-20"
        >
          <span className="font-body text-xs tracking-[0.3em] text-accent uppercase">
            {t('method.title')}
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white uppercase mt-2 mb-6">
            {t('method.subtitle')}
          </h2>
          <p className="font-body text-base md:text-lg text-white/50 max-w-2xl">
            {t('method.description')}
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {Array.isArray(steps) && steps.map((step, index) => {
            const Icon = icons[index % icons.length];
            const isLarge = index === 0 || index === 3;
            
            return (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                variants={fadeUpVariant}
                className={`group relative bg-[#0F0F0F] border border-white/5 hover:border-accent/30 p-8 md:p-10 transition-all duration-500 ${
                  isLarge ? 'md:row-span-1' : ''
                }`}
                data-testid={`method-step-${index}`}
              >
                {/* Step Number */}
                <div className="absolute top-6 right-6 font-heading text-6xl md:text-7xl font-black text-white/[0.03] tracking-tighter">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center bg-accent/10 border border-accent/20 mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-accent" />
                </div>

                {/* Content */}
                <h3 className="font-heading text-2xl md:text-3xl font-bold tracking-tight text-white uppercase mb-4">
                  {step.title}
                </h3>
                <p className="font-body text-white/50 leading-relaxed">
                  {step.description}
                </p>

                {/* Hover Accent */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
