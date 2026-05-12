import { motion } from 'framer-motion';
import { Instagram, Facebook, MessageCircle, ArrowUp } from 'lucide-react';

const footerLinks = {
  Collection: ['Women', 'Men', 'Unisex', 'New Arrivals', 'Bestsellers'],
  Services: ['Bespoke Fragrance', 'Gift Wrapping', 'Engraving', 'Corporate Gifts', 'Subscription'],
  Company: ['Our Story', 'Atelier', 'Press', 'Careers', 'Sustainability'],
  Support: ['Contact Us', 'Track Order', 'Returns', 'FAQ', 'Store Locator'],
};

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-gold-500/10">
      {/* Top gradient line */}
      <div className="divider-gold" />

      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `radial-gradient(circle at 10% 50%, #C9A84C, transparent 40%), radial-gradient(circle at 90% 50%, #C9A84C, transparent 40%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        {/* Main footer content */}
        <div className="py-16 lg:py-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="mb-6">
              <span className="font-accent text-lg tracking-[0.3em] text-gold-500 block leading-none">
                MAISON
              </span>
              <span className="font-display italic text-4xl text-white leading-none">
                Noir
              </span>
            </div>
            <p className="font-body font-light text-sm text-noir-300 leading-relaxed mb-8 max-w-xs">
              Crafting extraordinary fragrances since 2018. Every bottle is a testament
              to the art of fine perfumery — rare, unhurried, and deeply personal.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: 'https://instagram.com/maisonnoir', label: 'Instagram' },
                { icon: Facebook, href: 'https://facebook.com/maisonnoir', label: 'Facebook' },
                { icon: MessageCircle, href: 'https://wa.me/18002647665', label: 'WhatsApp' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/40 hover:text-gold-400 hover:border-gold-500/30 transition-all duration-300"
                  title={label}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-accent text-[10px] tracking-[0.3em] text-gold-500 mb-5">
                {title.toUpperCase()}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => {
                        const map = {
                          'Our Story': '#about',
                          'Contact Us': '#contact',
                          'Women': '#products',
                          'Men': '#products',
                          'Unisex': '#products',
                          'New Arrivals': '#products',
                          'Bestsellers': '#products',
                        };
                        const target = map[link] || '#hero';
                        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="font-body font-light text-xs text-noir-400 hover:text-gold-400 transition-colors duration-300 text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider-gold" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body font-light text-xs text-noir-500">
            © {new Date().getFullYear()} Maison Noir. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <button
                key={item}
                className="font-body font-light text-[10px] tracking-[0.1em] text-noir-500 hover:text-gold-500 transition-colors duration-300"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <motion.button
        onClick={scrollTop}
        whileHover={{ scale: 1.1, y: -3 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 w-10 h-10 bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-500 hover:bg-gold-500/20 hover:border-gold-500/60 transition-all duration-300 z-40"
        title="Scroll to top"
      >
        <ArrowUp size={16} />
      </motion.button>
    </footer>
  );
}
