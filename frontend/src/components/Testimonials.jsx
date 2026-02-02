import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Testimonials = () => {
  const { t } = useLanguage();
  const testimonials = t('testimonials.items');

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section 
      id="testimonials" 
      className="relative py-24 md:py-32 bg-[#050505]"
      data-testid="testimonials-section"
    >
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
            {t('testimonials.title')}
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white uppercase mt-2">
            {t('testimonials.subtitle')}
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {Array.isArray(testimonials) && testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              variants={fadeUpVariant}
              className="group relative bg-[#0F0F0F] border border-white/5 hover:border-accent/30 p-8 md:p-10 transition-all duration-500"
              data-testid={`testimonial-${index}`}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6">
                <Quote className="w-10 h-10 text-accent/20" />
              </div>

              {/* Result Badge */}
              <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/20 mb-6">
                <span className="font-body text-xs tracking-wide text-accent uppercase">
                  {testimonial.result}
                </span>
              </div>

              {/* Text */}
              <p className="font-body text-white/70 leading-relaxed mb-8 text-lg">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {/* Avatar Placeholder */}
                <div className="w-12 h-12 bg-[#1A1A1A] border border-white/10 flex items-center justify-center">
                  <span className="font-heading text-lg font-bold text-white/40">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>

                <div>
                  <div className="font-heading text-base font-bold text-white tracking-tight">
                    {testimonial.name}
                  </div>
                  <div className="font-body text-sm text-white/40">
                    {testimonial.role}
                  </div>
                </div>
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
