import { motion } from 'framer-motion';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Contact = () => {
  const { t } = useLanguage();

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  const whatsappNumber = "5511999999999";
  const whatsappMessage = encodeURIComponent("Olá Lucas! Gostaria de saber mais sobre seus serviços de personal trainer.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section 
      id="contact" 
      className="relative py-24 md:py-32 bg-[#0A0A0A] overflow-hidden"
      data-testid="contact-section"
    >
      {/* Background Accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] -translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none noise-texture" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            variants={fadeUpVariant}
          >
            <span className="font-body text-xs tracking-[0.3em] text-accent uppercase">
              {t('contact.title')}
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white uppercase mt-2 mb-6">
              {t('contact.subtitle')}
            </h2>
            <p className="font-body text-base md:text-lg text-white/50 max-w-xl mx-auto mb-12">
              {t('contact.description')}
            </p>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            variants={fadeUpVariant}
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 bg-accent hover:bg-blue-600 text-white px-10 py-5 uppercase tracking-[0.15em] font-bold text-base transition-all duration-300 hover:tracking-[0.2em]"
              data-testid="whatsapp-cta"
            >
              <MessageCircle size={22} />
              {t('contact.cta')}
              <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </a>

            <p className="font-body text-sm text-white/30 mt-6">
              {t('contact.footer')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
