import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const PerfumeBottleSVG = () => (
  <svg viewBox="0 0 200 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Glow effect */}
    <defs>
      <radialGradient id="bottleGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="bottleBody" cx="40%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#2a2010" />
        <stop offset="40%" stopColor="#1a1508" />
        <stop offset="100%" stopColor="#0a0a08" />
      </radialGradient>
      <linearGradient id="goldShine" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E8C97A" />
        <stop offset="50%" stopColor="#C9A84C" />
        <stop offset="100%" stopColor="#8B6914" />
      </linearGradient>
      <linearGradient id="glassReflect" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
        <stop offset="30%" stopColor="#ffffff" stopOpacity="0.05" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>

    {/* Background glow */}
    <ellipse cx="100" cy="200" rx="90" ry="130" fill="url(#bottleGlow)" opacity="0.6" />

    {/* Bottle cap / atomizer */}
    <rect x="80" y="20" width="40" height="8" rx="4" fill="url(#goldShine)" />
    <rect x="86" y="28" width="28" height="20" rx="3" fill="url(#goldShine)" />
    <rect x="88" y="30" width="24" height="16" rx="2" fill="#3a2a08" opacity="0.8" />

    {/* Neck */}
    <rect x="84" y="48" width="32" height="30" rx="2" fill="url(#bottleBody)" />
    <rect x="84" y="48" width="8" height="30" rx="2" fill="url(#glassReflect)" />
    {/* Neck gold band */}
    <rect x="82" y="75" width="36" height="4" rx="1" fill="url(#goldShine)" />

    {/* Main bottle body */}
    <rect x="60" y="79" width="80" height="200" rx="6" fill="url(#bottleBody)" />
    {/* Glass reflection on body */}
    <rect x="60" y="79" width="20" height="200" rx="6" fill="url(#glassReflect)" />

    {/* Gold trim top */}
    <rect x="58" y="79" width="84" height="5" rx="2" fill="url(#goldShine)" />

    {/* Label area */}
    <rect x="68" y="120" width="64" height="100" rx="2" fill="#0a0a08" opacity="0.6" />
    <rect x="68" y="120" width="64" height="1" fill="url(#goldShine)" />
    <rect x="68" y="220" width="64" height="1" fill="url(#goldShine)" />
    <rect x="68" y="120" width="1" height="100" fill="url(#goldShine)" />
    <rect x="131" y="120" width="1" height="100" fill="url(#goldShine)" />

    {/* Label text */}
    <text x="100" y="153" textAnchor="middle" fill="#C9A84C" fontSize="6" fontFamily="Cinzel" letterSpacing="3">MAISON</text>
    <text x="100" y="168" textAnchor="middle" fill="#E8C97A" fontSize="14" fontFamily="Garamond, serif" fontStyle="italic">Noir</text>
    <text x="100" y="183" textAnchor="middle" fill="#8B6914" fontSize="4" fontFamily="Cinzel" letterSpacing="2">PARFUM</text>

    {/* Ornamental dividers on label */}
    <line x1="75" y1="176" x2="90" y2="176" stroke="#C9A84C" strokeWidth="0.5" opacity="0.6" />
    <line x1="110" y1="176" x2="125" y2="176" stroke="#C9A84C" strokeWidth="0.5" opacity="0.6" />
    <circle cx="100" cy="176" r="1.5" fill="#C9A84C" opacity="0.6" />

    {/* Bottom gold band */}
    <rect x="58" y="274" width="84" height="5" rx="2" fill="url(#goldShine)" />

    {/* Base */}
    <rect x="55" y="279" width="90" height="12" rx="4" fill="url(#goldShine)" opacity="0.8" />

    {/* Shine highlight on bottle */}
    <ellipse cx="76" cy="140" rx="4" ry="20" fill="white" opacity="0.04" />

    {/* Particle/mist effects */}
    <circle cx="140" cy="60" r="2" fill="#C9A84C" opacity="0.4" filter="url(#glow)" />
    <circle cx="155" cy="45" r="1.5" fill="#E8C97A" opacity="0.3" filter="url(#glow)" />
    <circle cx="148" cy="35" r="1" fill="#C9A84C" opacity="0.5" filter="url(#glow)" />
    <circle cx="162" cy="58" r="1" fill="#E8C97A" opacity="0.25" filter="url(#glow)" />
    <circle cx="135" cy="38" r="0.8" fill="#C9A84C" opacity="0.4" filter="url(#glow)" />
  </svg>
);

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const yBottle = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-noir-900" />

      {/* Radial gradient center */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 60%, rgba(201,168,76,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Ambient light circles */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.06, 0.1, 0.06] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }}
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.04, 0.08, 0.04] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Main Content */}
      <motion.div
        style={{ y: yText, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-0 items-center min-h-screen">
          {/* Left Text */}
          <div className="flex flex-col justify-center lg:pr-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <span className="label-text">Est. 2018 — Paris, France</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="section-title mt-6 mb-4 text-white"
            >
              Where Scent
              <br />
              Becomes{' '}
              <span className="gold-text">Memory</span>
            </motion.h1>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '80px' }}
              transition={{ duration: 1, delay: 0.9 }}
              className="h-px bg-gradient-to-r from-gold-500 to-transparent mb-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="font-body font-light text-noir-200 text-lg leading-relaxed max-w-md mb-10"
            >
              Each Maison Noir creation is a chapter of a story never told — rare ingredients,
              master craftsmanship, and an alchemy that transforms the invisible into the unforgettable.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold"
              >
                Explore Collection
              </button>
              <button
                onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline"
              >
                Our Story
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.3 }}
              className="flex gap-10 mt-14"
            >
              {[
                { num: '28+', label: 'Fragrances' },
                { num: '12K+', label: 'Clients' },
                { num: '15+', label: 'Awards' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl text-gold-400">{stat.num}</div>
                  <div className="font-accent text-[10px] tracking-[0.2em] text-noir-300 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Bottle */}
          <motion.div
            style={{ y: yBottle }}
            className="flex items-center justify-center lg:justify-end"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Bottle glow */}
              <div
                className="absolute inset-0 scale-150 opacity-30 blur-3xl"
                style={{ background: 'radial-gradient(ellipse, #C9A84C, transparent 70%)' }}
              />

              {/* Floating bottle */}
              <motion.div
                animate={{ y: [-10, 10, -10], rotateZ: [-1, 1, -1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-52 lg:w-72"
              >
                <PerfumeBottleSVG />
              </motion.div>

              {/* Orbiting particle */}
              <motion.div
                className="absolute top-12 -right-4 w-2 h-2 rounded-full bg-gold-400"
                animate={{ y: [-8, 8, -8], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute bottom-20 -left-6 w-1.5 h-1.5 rounded-full bg-gold-300"
                animate={{ y: [8, -8, 8], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-accent text-[9px] tracking-[0.3em] text-gold-600">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={16} className="text-gold-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
