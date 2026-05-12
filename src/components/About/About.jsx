import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function About() {
  const [leftRef, leftVisible] = useScrollReveal({ threshold: 0.15 });
  const [rightRef, rightVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="divider-gold mb-0" />

      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div
          className="absolute -left-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }}
        />
        <div
          className="absolute right-0 bottom-0 w-64 h-64 rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }}
        />
        {/* Roman numeral decoration */}
        <div className="absolute right-12 top-20 font-display text-[12rem] font-light text-white/[0.015] select-none leading-none">
          II
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — Visual */}
          <motion.div
            ref={leftRef}
            initial={{ opacity: 0, x: -60 }}
            animate={leftVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Main image placeholder — elegant dark composition */}
            <div
              className="relative w-full aspect-[3/4] overflow-hidden"
              style={{
                background: 'linear-gradient(160deg, #1a1205 0%, #0f0c08 40%, #0a0a0a 100%)',
                border: '1px solid rgba(201,168,76,0.15)',
              }}
            >
              {/* Inner decoration */}
              <div className="absolute inset-8 border border-gold-500/10" />
              <div className="absolute inset-12 border border-gold-500/5" />

              {/* Central ornamental content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
                {/* Large decorative letter */}
                <div className="font-display italic text-9xl text-gold-500/20 leading-none select-none">
                  M
                </div>
                {/* Ornamental divider */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500/40" />
                  <span className="text-gold-500/40 text-xs">✦</span>
                  <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500/40" />
                </div>
                {/* Atmospheric text */}
                <div className="text-center px-8">
                  <p className="font-display italic text-2xl text-white/40 leading-relaxed">
                    "Fragrance is the
                    <br />most intimate art."
                  </p>
                  <p className="font-accent text-[9px] tracking-[0.3em] text-gold-500/40 mt-3">
                    — JEAN-CLAUDE ELLENA
                  </p>
                </div>
              </div>

              {/* Corner ornaments */}
              {[
                'top-4 left-4',
                'top-4 right-4 rotate-90',
                'bottom-4 left-4 -rotate-90',
                'bottom-4 right-4 rotate-180',
              ].map((pos, i) => (
                <div key={i} className={`absolute ${pos} w-6 h-6`}>
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M0 0 L12 0 L12 2 L2 2 L2 12 L0 12 Z" fill="#C9A84C" opacity="0.3" />
                  </svg>
                </div>
              ))}
            </div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={leftVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute -bottom-8 -right-8 glass-card px-6 py-4 max-w-[180px]"
            >
              <div className="font-display italic text-3xl text-gold-400 mb-1">2018</div>
              <div className="font-accent text-[9px] tracking-[0.2em] text-noir-300">Founded in Paris</div>
            </motion.div>
          </motion.div>

          {/* Right — Story */}
          <motion.div
            ref={rightRef}
            initial={{ opacity: 0, x: 60 }}
            animate={rightVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="pt-8 lg:pt-0"
          >
            <span className="label-text">Our Story</span>

            <h2 className="section-title text-white mt-4 mb-6">
              Born from the
              <br />
              <span className="gold-text font-display italic">Obsession</span>
              <br />
              with Perfection
            </h2>

            <div className="divider-gold w-20 mb-8" />

            <div className="space-y-5 font-body font-light text-noir-200 leading-relaxed">
              <p>
                Maison Noir was conceived in a small atelier on the Île Saint-Louis in 2018,
                where our founder — a third-generation perfumer — refused to compromise the
                ancient art of fine fragrance for the sake of commerce.
              </p>
              <p>
                Every creation begins with a journey: to the oud forests of Laos, the rose
                valleys of Bulgaria, the vanilla plains of Madagascar. We travel not to source
                ingredients — we travel to understand them, to form a relationship with the
                earth that produces them.
              </p>
              <p>
                The result is a collection of rare, unhurried fragrances that speak differently
                on every skin — because great perfumery is never a monologue. It is always
                a conversation.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-6 mt-10">
              {[
                { title: 'Rarity', desc: 'Only materials of the highest provenance' },
                { title: 'Patience', desc: 'Fragrances aged for 12–24 months' },
                { title: 'Integrity', desc: 'No synthetics. No shortcuts. Ever.' },
                { title: 'Legacy', desc: 'Craftsmanship passed down generations' },
              ].map((val) => (
                <div key={val.title} className="border-t border-gold-500/20 pt-4">
                  <div className="font-accent text-xs tracking-[0.2em] text-gold-500 mb-1">{val.title}</div>
                  <div className="font-body font-light text-xs text-noir-300">{val.desc}</div>
                </div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              className="btn-outline mt-10"
            >
              Meet Our Perfumer
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
