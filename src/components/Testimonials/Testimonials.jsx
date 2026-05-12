import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../../data/products';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const StarRow = ({ rating }) => (
  <div className="flex gap-1">
    {Array.from({ length: rating }).map((_, i) => (
      <span key={i} className="text-gold-500 text-xs">★</span>
    ))}
  </div>
);

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [headerRef, headerVisible] = useScrollReveal();

  const paginate = (dir) => {
    setDirection(dir);
    setActive((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <section id="testimonials" className="py-32 relative">
      <div className="divider-gold" />

      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(201,168,76,0.04), transparent)',
        }}
      />

      {/* Decorative quote marks */}
      <div className="absolute top-24 left-8 lg:left-24 font-display text-[20rem] text-white/[0.015] leading-none select-none pointer-events-none">
        "
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={headerVisible ? { opacity: 1 } : {}}
            className="label-text"
          >
            Client Voices
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="section-title text-white mt-4"
          >
            Words from Those
            <br />
            Who{' '}
            <span className="gold-text font-display italic">Have Felt It</span>
          </motion.h2>
        </div>

        {/* Main testimonial — featured */}
        <div className="max-w-4xl mx-auto">
          <div className="testimonial-card relative p-10 lg:p-16 overflow-hidden mb-12">
            {/* Quote icon */}
            <div className="absolute top-8 right-8 opacity-10">
              <Quote size={60} className="text-gold-400" />
            </div>

            <AnimatePresence custom={direction} mode="wait" initial={false}>
              <motion.div
                key={active}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <StarRow rating={testimonials[active].rating} />

                <blockquote className="font-display italic text-xl lg:text-2xl text-white/90 leading-relaxed mt-6 mb-8">
                  "{testimonials[active].text}"
                </blockquote>

                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-accent text-sm text-gold-900"
                    style={{ background: 'linear-gradient(135deg, #E8C97A, #C9A84C)' }}
                  >
                    {testimonials[active].avatar}
                  </div>
                  <div>
                    <div className="font-body font-medium text-white text-sm">
                      {testimonials[active].name}
                    </div>
                    <div className="font-accent text-[10px] tracking-[0.15em] text-gold-600 mt-0.5">
                      {testimonials[active].role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="relative z-10 flex items-center justify-between">
            {/* Dots */}
            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > active ? 1 : -1);
                    setActive(i);
                  }}
                  className="transition-all duration-300"
                >
                  <div
                    className={`h-[1px] transition-all duration-500 ${
                      i === active ? 'w-10 bg-gold-500' : 'w-4 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(-1)}
                className="w-10 h-10 border border-gold-500/30 flex items-center justify-center text-gold-500 hover:bg-gold-500/10 hover:border-gold-500/60 transition-all duration-300 cursor-pointer pointer-events-auto"
              >
                <ChevronLeft size={16} />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(1)}
                className="w-10 h-10 border border-gold-500/30 flex items-center justify-center text-gold-500 hover:bg-gold-500/10 hover:border-gold-500/60 transition-all duration-300 cursor-pointer pointer-events-auto"
              >
                <ChevronRight size={16} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom row of mini cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              onClick={() => {
                setDirection(i > active ? 1 : -1);
                setActive(i);
              }}
              className={`p-4 cursor-pointer transition-all duration-400 border ${
                i === active
                  ? 'border-gold-500/40 bg-gold-500/5'
                  : 'border-white/5 hover:border-gold-500/20'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-accent text-xs text-gold-900 shrink-0"
                  style={{ background: 'linear-gradient(135deg, #E8C97A, #C9A84C)' }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-body text-xs text-white/80">{t.name.split(' ')[0]}</div>
                  <StarRow rating={t.rating} />
                </div>
              </div>
              <p className="font-body font-light text-[11px] text-noir-400 leading-relaxed line-clamp-2">
                {t.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
