import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Instagram, Facebook, Mail, Phone, MapPin, Send } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const InputField = ({ label, type = 'text', placeholder, value, onChange, required }) => (
  <div className="group">
    <label className="font-accent text-[9px] tracking-[0.25em] text-gold-600 block mb-2">
      {label} {required && <span className="text-gold-400">*</span>}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 font-body font-light text-sm text-white placeholder-white/20 outline-none transition-all duration-300 focus:border-gold-500/50 focus:bg-white/[0.05] hover:border-white/20"
    />
  </div>
);

export default function Contact() {
  const [headerRef, headerVisible] = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission (no backend)
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="divider-gold" />

      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-96 h-96 opacity-[0.05]"
          style={{ background: 'radial-gradient(circle at top right, #C9A84C, transparent)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={headerVisible ? { opacity: 1 } : {}}
            className="label-text"
          >
            Get in Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="section-title text-white mt-4"
          >
            Begin Your{' '}
            <span className="gold-text font-display italic">Fragrance</span>
            <br />
            Journey
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-2 space-y-10"
          >
            {/* Info items */}
            <div>
              <h3 className="font-display italic text-2xl text-white mb-6">
                We'd love to hear from you.
              </h3>
              <p className="font-body font-light text-sm text-noir-300 leading-relaxed">
                Whether you're seeking guidance on the perfect scent, inquiring about a
                bespoke commission, or simply want to share your experience — we are here.
              </p>
            </div>

            <div className="space-y-5">
              {[
                { icon: Mail, label: 'Email', value: 'hello@maisonnoir.com' },
                { icon: Phone, label: 'Phone', value: '+1 (800) 264-7665' },
                { icon: MapPin, label: 'Atelier', value: '12 Rue de la Paix, Paris 75002' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-8 h-8 border border-gold-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={14} className="text-gold-500" />
                  </div>
                  <div>
                    <div className="font-accent text-[9px] tracking-[0.2em] text-gold-600 mb-0.5">{label}</div>
                    <div className="font-body font-light text-sm text-white/80">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="divider-gold" />

            {/* Social links */}
            <div>
              <div className="font-accent text-[9px] tracking-[0.3em] text-gold-600 mb-5">
                FOLLOW US
              </div>
              <div className="flex gap-3">
                {[
                  {
                    icon: MessageCircle,
                    label: 'WhatsApp',
                    href: 'https://wa.me/18002647665',
                    color: '#25D366',
                  },
                  {
                    icon: Instagram,
                    label: 'Instagram',
                    href: 'https://instagram.com/maisonnoir',
                    color: '#E1306C',
                  },
                  {
                    icon: Facebook,
                    label: 'Facebook',
                    href: 'https://facebook.com/maisonnoir',
                    color: '#1877F2',
                  },
                ].map(({ icon: Icon, label, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all duration-300 hover:border-white/30"
                    title={label}
                    style={{ '--hover-color': color }}
                  >
                    <Icon size={16} />
                  </motion.a>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <motion.a
                href="https://wa.me/18002647665?text=Hello%2C%20I'm%20interested%20in%20Maison%20Noir%20fragrances."
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 mt-5 px-5 py-3 border border-green-500/30 hover:border-green-500/60 hover:bg-green-500/5 transition-all duration-300 group w-fit"
              >
                <MessageCircle size={16} className="text-green-400" />
                <span className="font-accent text-[10px] tracking-[0.2em] text-green-400">
                  CHAT ON WHATSAPP
                </span>
              </motion.a>
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-8 lg:p-10 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, #C9A84C40, transparent)' }}
              />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <div className="font-display text-6xl text-gold-400 mb-4">✦</div>
                  <h3 className="font-display italic text-2xl text-white mb-3">
                    Message Received
                  </h3>
                  <p className="font-body font-light text-sm text-noir-300">
                    Thank you for reaching out. We will respond within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <InputField
                      label="Full Name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={set('name')}
                      required
                    />
                    <InputField
                      label="Email Address"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={set('email')}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <InputField
                      label="Phone (Optional)"
                      type="tel"
                      placeholder="+1 (000) 000-0000"
                      value={form.phone}
                      onChange={set('phone')}
                    />
                    <div className="group">
                      <label className="font-accent text-[9px] tracking-[0.25em] text-gold-600 block mb-2">
                        Subject
                      </label>
                      <select
                        value={form.subject}
                        onChange={set('subject')}
                        className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 font-body font-light text-sm text-white/80 outline-none transition-all duration-300 focus:border-gold-500/50 appearance-none cursor-pointer"
                        style={{ background: 'rgba(255,255,255,0.03)' }}
                      >
                        <option value="" className="bg-noir-800">Select a topic</option>
                        <option value="order" className="bg-noir-800">Order Inquiry</option>
                        <option value="bespoke" className="bg-noir-800">Bespoke Fragrance</option>
                        <option value="wholesale" className="bg-noir-800">Wholesale</option>
                        <option value="press" className="bg-noir-800">Press & Media</option>
                        <option value="other" className="bg-noir-800">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="group">
                    <label className="font-accent text-[9px] tracking-[0.25em] text-gold-600 block mb-2">
                      Message <span className="text-gold-400">*</span>
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Tell us about your fragrance desires..."
                      value={form.message}
                      onChange={set('message')}
                      required
                      className="w-full bg-white/[0.03] border border-white/10 px-4 py-3 font-body font-light text-sm text-white placeholder-white/20 outline-none transition-all duration-300 focus:border-gold-500/50 focus:bg-white/[0.05] resize-none hover:border-white/20"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="btn-gold w-full flex items-center justify-center gap-3"
                  >
                    <span>Send Message</span>
                    <Send size={14} />
                  </motion.button>

                  <p className="font-body font-light text-[11px] text-noir-500 text-center">
                    We respond within 24 hours, Monday through Saturday.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
