import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

export const Results = () => {
  const { t } = useLanguage();
  const metrics = t('results.metrics');

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section 
      id="results" 
      className="relative py-24 md:py-32 bg-[#0A0A0A] overflow-hidden"
      data-testid="results-section"
    >
      {/* Background Accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px]" />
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
          className="text-center mb-16 md:mb-20"
        >
          <span className="font-body text-xs tracking-[0.3em] text-accent uppercase">
            {t('results.title')}
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white uppercase mt-2 mb-6">
            {t('results.subtitle')}
          </h2>
          <p className="font-body text-base md:text-lg text-white/50 max-w-2xl mx-auto">
            {t('results.description')}
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {Array.isArray(metrics) && metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              variants={fadeUpVariant}
              className="group relative bg-[#0F0F0F] border border-white/5 hover:border-accent/30 p-8 md:p-10 text-center transition-all duration-500"
              data-testid={`metric-${index}`}
            >
              {/* Value */}
              <div className="font-heading text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white mb-2 group-hover:text-accent transition-colors duration-300">
                {metric.value}
              </div>

              {/* Label */}
              <div className="font-body text-sm tracking-wide text-white/50 uppercase">
                {metric.label}
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-accent/30 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
