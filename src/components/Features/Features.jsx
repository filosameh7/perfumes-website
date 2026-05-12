import { motion } from 'framer-motion';
import { features } from '../../data/products';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Features() {
  const [headerRef, headerVisible] = useScrollReveal();

  return (
    <section id="features" className="py-32 relative overflow-hidden">
      <div className="divider-gold" />

      {/* Background */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(201,168,76,0.5) 39px, rgba(201,168,76,0.5) 40px)',
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, #C9A84C, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={headerVisible ? { opacity: 1 } : {}}
            className="label-text"
          >
            Why Maison Noir
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="section-title text-white mt-4"
          >
            The Art of{' '}
            <span className="gold-text font-display italic">Uncompromising</span>
            <br />
            Excellence
          </motion.h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gold-500/10">
          {features.map((feature, i) => (
            <FeatureCard key={feature.id} feature={feature} index={i} />
          ))}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-20 glass-card p-10 lg:p-16 text-center relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{ background: 'linear-gradient(135deg, #C9A84C, transparent 50%)' }}
          />
          <span className="label-text">Limited Offer</span>
          <h3 className="font-display italic text-3xl lg:text-5xl text-white mt-4 mb-4">
            Complimentary Engraving
            <br />
            <span className="gold-text">On All Orders Over $300</span>
          </h3>
          <p className="font-body font-light text-noir-300 mb-8 max-w-lg mx-auto">
            Make your Maison Noir bottle truly yours. Each piece can be engraved with
            up to 30 characters — a name, a date, or a feeling.
          </p>
          <button
            className="btn-gold"
            onClick={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Shop Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }) {
  const [ref, visible] = useScrollReveal({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={visible ? { opacity: 1 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      whileHover={{ backgroundColor: 'rgba(201,168,76,0.04)' }}
      className="bg-noir-900 p-10 group transition-all duration-500 relative overflow-hidden"
    >
      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-0 h-0 transition-all duration-500 group-hover:w-12 group-hover:h-12"
        style={{
          borderTop: '1px solid rgba(201,168,76,0.3)',
          borderRight: '1px solid rgba(201,168,76,0.3)',
        }}
      />

      {/* Symbol */}
      <div className="font-display text-5xl text-gold-500/30 group-hover:text-gold-500/50 transition-colors duration-500 mb-6 leading-none">
        {feature.symbol}
      </div>

      {/* Icon label */}
      <div className="font-accent text-[9px] tracking-[0.35em] text-gold-600 mb-3">
        {feature.icon}
      </div>

      {/* Title */}
      <h3 className="font-display italic text-xl text-white mb-3 group-hover:text-gold-300 transition-colors duration-300">
        {feature.title}
      </h3>

      {/* Description */}
      <p className="font-body font-light text-sm text-noir-300 leading-relaxed">
        {feature.desc}
      </p>

      {/* Bottom bar */}
      <div
        className="absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-700"
        style={{ background: 'linear-gradient(90deg, #C9A84C, transparent)' }}
      />
    </motion.div>
  );
}
