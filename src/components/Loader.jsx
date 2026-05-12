import { motion } from 'framer-motion';

export default function Loader({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-noir-900"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Animated logo reveal */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex flex-col items-center"
      >
        <motion.span
          initial={{ letterSpacing: '0.5em', opacity: 0 }}
          animate={{ letterSpacing: '0.4em', opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-accent text-sm text-gold-500 block"
        >
          MAISON
        </motion.span>
        <motion.span
          initial={{ opacity: 0, scaleX: 0.8 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-display italic text-6xl text-white leading-none"
        >
          Noir
        </motion.span>
      </motion.div>

      {/* Loading bar */}
      <div className="mt-12 w-32 h-px bg-white/10 relative overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0"
          style={{ background: 'linear-gradient(90deg, #C9A84C, #E8C97A)' }}
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeInOut' }}
          onAnimationComplete={onComplete}
        />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 0.8 }}
        className="font-accent text-[9px] tracking-[0.4em] text-noir-400 mt-4"
      >
        PARIS · 2018
      </motion.p>
    </motion.div>
  );
}
