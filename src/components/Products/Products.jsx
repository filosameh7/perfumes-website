import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Star } from 'lucide-react';
import { products, categories } from '../../data/products';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const ProductCard = ({ product, index }) => {
  const [ref, visible] = useScrollReveal({ threshold: 0.1 });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="product-card group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image/Visual Area */}
      <div className="relative h-72 overflow-hidden flex items-center justify-center"
           style={{ background: `radial-gradient(ellipse at center, ${product.color}20, #0a0a0a 70%)` }}>

        {/* Category badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="font-accent text-[9px] tracking-[0.25em] text-gold-400 px-3 py-1 border border-gold-500/20 bg-noir-900/60 backdrop-blur-sm">
            {product.category.toUpperCase()}
          </span>
        </div>

        {/* Intensity badge */}
        <div className="absolute top-4 right-4 z-10">
          <span className="font-body text-[9px] tracking-[0.2em] text-noir-300 px-2 py-1 bg-white/5">
            {product.intensity}
          </span>
        </div>

        {/* Product visual — stylized bottle shape */}
        <motion.div
          animate={hovered ? { scale: 1.05, y: -8 } : { scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          {/* Glow behind bottle */}
          <div
            className="absolute inset-0 scale-150 blur-2xl opacity-40 transition-opacity duration-500 group-hover:opacity-70"
            style={{ background: `radial-gradient(circle, ${product.color}, transparent)` }}
          />

          {/* Stylized bottle using CSS */}
          <div className="relative flex flex-col items-center">
            {/* Cap */}
            <div className="w-7 h-3 rounded-t-sm" style={{ background: 'linear-gradient(135deg, #E8C97A, #C9A84C)' }} />
            {/* Neck */}
            <div className="w-10 h-8 relative" style={{ background: 'linear-gradient(180deg, #1a1205, #0a0a08)' }}>
              <div className="absolute inset-0 left-0 w-2 opacity-20" style={{ background: 'linear-gradient(90deg, white, transparent)' }} />
            </div>
            {/* Gold band */}
            <div className="w-14 h-1.5" style={{ background: 'linear-gradient(90deg, #8B6914, #E8C97A, #8B6914)' }} />
            {/* Body */}
            <div
              className="w-24 h-36 relative flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #1a1205 0%, #0f0f08 50%, #0a0a08 100%)',
                border: `1px solid ${product.color}30`,
                boxShadow: `inset -4px 0 8px rgba(0,0,0,0.5), 4px 0 12px ${product.color}15`,
              }}
            >
              {/* Glass reflection */}
              <div className="absolute left-0 top-0 bottom-0 w-3 opacity-10"
                   style={{ background: 'linear-gradient(90deg, white, transparent)' }} />
              {/* Emoji decoration */}
              <span className="text-3xl opacity-60">{product.emoji}</span>
              {/* Label line */}
              <div className="absolute bottom-6 left-3 right-3">
                <div className="h-px mb-1" style={{ background: `linear-gradient(90deg, transparent, ${product.color}60, transparent)` }} />
              </div>
            </div>
            {/* Base */}
            <div className="w-26 h-3 rounded-b-sm" style={{ width: '104px', background: 'linear-gradient(135deg, #C9A84C, #8B6914)' }} />
          </div>
        </motion.div>

        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-gradient-to-t from-noir-900/80 via-transparent to-transparent"
        />
      </div>

      {/* Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-display italic text-xl text-white group-hover:text-gold-300 transition-colors duration-300">
            {product.name}
          </h3>
          <span className="font-accent text-sm text-gold-500 whitespace-nowrap ml-4">
            ${product.price}
          </span>
        </div>

        <p className="font-body font-light text-sm text-noir-300 leading-relaxed mb-4">
          {product.shortDesc}
        </p>

        {/* Notes preview */}
        <div className="flex gap-4 mb-5 pb-5 border-b border-gold-500/10">
          {[['T', product.notes.top.split(',')[0]], ['M', product.notes.mid.split(',')[0]], ['B', product.notes.base.split(',')[0]]].map(([label, note]) => (
            <div key={label} className="flex flex-col">
              <span className="font-accent text-[8px] tracking-[0.2em] text-gold-600">{label}</span>
              <span className="font-body text-[10px] text-noir-300 mt-0.5">{note.trim()}</span>
            </div>
          ))}
        </div>

        {/* Action */}
        <div className="flex items-center justify-between">
          <span className="font-body font-light text-xs text-noir-400">{product.size}</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-gold-500 hover:text-gold-300 transition-colors duration-300"
          >
            <span className="font-accent text-[9px] tracking-[0.2em]">ADD TO BAG</span>
            <ShoppingBag size={14} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [headerRef, headerVisible] = useScrollReveal();

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-32 relative">
      {/* Subtle top separator */}
      <div className="divider-gold mb-0" />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #C9A84C 1px, transparent 1px), radial-gradient(circle at 80% 50%, #C9A84C 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={headerVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="label-text"
          >
            The Collection
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="section-title mt-4 mb-4 text-white"
          >
            Curated{' '}
            <span className="gold-text font-display italic">Masterpieces</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={headerVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="font-body font-light text-noir-300 max-w-xl mx-auto mt-4"
          >
            Every fragrance is a world unto itself — a dialogue between rare materials,
            time, and the skin that wears it.
          </motion.p>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="flex justify-center gap-2 mt-10"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 font-accent text-[10px] tracking-[0.25em] transition-all duration-400 ${
                  activeCategory === cat
                    ? 'bg-gold-500/10 text-gold-400 border border-gold-500/40'
                    : 'text-noir-300 border border-white/10 hover:border-gold-500/20 hover:text-gold-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16"
        >
          <button className="btn-outline">
            View Full Collection
          </button>
        </motion.div>
      </div>
    </section>
  );
}
