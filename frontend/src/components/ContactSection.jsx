import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const MessageSquare = Icons['MessageSquare'] || Icons['HelpCircle'];
const CheckCircle = Icons['CheckCircle'] || Icons['HelpCircle'];
const Send = Icons['Send'] || Icons['HelpCircle'];
const User = Icons['User'] || Icons['HelpCircle'];
const Mail = Icons['Mail'] || Icons['HelpCircle'];
const MessageCircle = Icons['MessageCircle'] || Icons['HelpCircle'];

const INITIAL_FORM = { name: '', email: '', message: '' };
const INITIAL_ERRORS = { name: '', email: '', message: '' };

export default function ContactSection({ on_submit }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const next = { name: '', email: '', message: '' };
    let valid = true;
    if (!form?.name?.trim()) {
      next.name = 'Name is required.';
      valid = false;
    }
    if (!form?.email?.trim()) {
      next.email = 'Email is required.';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form?.email)) {
      next.email = 'Enter a valid email address.';
      valid = false;
    }
    if (!form?.message?.trim() || form?.message?.trim()?.length < 10) {
      next.message = 'Message must be at least 10 characters.';
      valid = false;
    }
    setErrors(next);
    return valid;
  }

  function handleChange(e) {
    const { name, value } = e.currentTarget;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1400));
    setLoading(false);
    setSubmitted(true);
    on_submit?.(form);
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setErrors(INITIAL_ERRORS);
    setSubmitted(false);
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
  };

  const fieldVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-black border-t-4"
      style={{ borderTopColor: '#7B2FBE' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(123,47,190,0.13) 0%, transparent 70%)'
        }}
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 py-16 md:px-12 md:py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-6 lg:w-2/5 w-full"
          >
            <div className="flex flex-col gap-2">
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: '#9B59D6' }}
              >
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight font-inter">
                Let's Build Something
                <span style={{ color: '#7B2FBE' }}> Extraordinary.</span>
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed mt-1">
                Have a 3D printing project in mind? Reach out instantly via WhatsApp or send us a message below.
              </p>
            </div>

            <a
              href="https://wa.me/918247757436"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full font-bold text-white text-base w-fit shadow-lg select-none bg-[#25D366] hover:bg-[#1ebe5b] transition-colors duration-200"
              style={{ boxShadow: '0 4px 32px 0 rgba(37,211,102,0.4)' }}
              aria-label="Chat on WhatsApp"
            >
              <MessageSquare size={22} strokeWidth={2.2} />
              Chat on WhatsApp — +91 82477 57436
            </a>

            <p className="text-zinc-500 text-xs leading-relaxed" style={{ maxWidth: 280 }}>
              Average response time under 2 hours. Available Mon–Sat, 9AM–7PM IST.
            </p>

            <div className="mt-4 flex flex-col gap-3">
              {[
                { icon: 'Printer', label: 'FDM, SLA & Resin Printing' },
                { icon: 'Layers', label: 'Custom Figurines & Prototypes' },
                { icon: 'Zap', label: 'Fast 48h Turnaround Available' }
              ].map((item) => {
                const ItemIcon = Icons[item?.icon] || Icons['HelpCircle'];
                return (
                  <motion.div
                    key={item?.label}
                    variants={fieldVariants}
                    className="flex items-center gap-3"
                  >
                    <span
                      className="flex items-center justify-center w-8 h-8 rounded-sm flex-shrink-0"
                      style={{ background: 'rgba(123,47,190,0.18)', border: '1px solid rgba(123,47,190,0.3)' }}
                    >
                      <ItemIcon size={15} style={{ color: '#9B59D6' }} strokeWidth={2} />
                    </span>
                    <span className="text-zinc-300 text-sm">{item?.label}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="lg:w-3/5 w-full"
          >
            <div
              className="relative rounded-sm overflow-hidden"
              style={{
                background: '#0E0E0E',
                border: '4px solid #1A1A1A',
                boxShadow: '0 8px 48px 0 rgba(0,0,0,0.7), 0 0 0 1px rgba(123,47,190,0.15)'
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, #7B2FBE, transparent)' }}
              />

              <div className="p-8 md:p-10">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="flex flex-col items-center justify-center gap-5 py-12 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.5, ease: 'anticipate', delay: 0.1 }}
                        className="flex items-center justify-center w-16 h-16 rounded-full"
                        style={{ background: 'rgba(123,47,190,0.2)', border: '2px solid #7B2FBE' }}
                      >
                        <CheckCircle size={32} style={{ color: '#7B2FBE' }} strokeWidth={2.2} />
                      </motion.div>
                      <div className="flex flex-col gap-2">
                        <h3 className="text-white text-xl font-bold tracking-tight">Message Sent!</h3>
                        <p className="text-zinc-400 text-sm">
                          Thank you for reaching out. We'll get back to you within 2 hours.
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        onClick={handleReset}
                        className="mt-2 px-7 py-3 text-sm font-bold text-white tracking-widest uppercase rounded-sm"
                        style={{ background: '#7B2FBE', border: '2px solid #7B2FBE' }}
                      >
                        Send Another
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="flex flex-col gap-7"
                    >
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-name"
                          className="text-xs font-bold tracking-widest uppercase"
                          style={{ color: '#9B59D6' }}
                        >
                          Full Name
                        </label>
                        <div className="relative">
                          <User
                            size={15}
                            strokeWidth={2}
                            className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                            style={{ color: '#6B3A8A' }}
                          />
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            value={form?.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className="w-full pl-11 pr-4 py-4 text-sm text-white placeholder-zinc-600 bg-zinc-900 rounded-sm outline-none transition-all duration-200 focus:ring-0"
                            style={{
                              border: errors?.name
                                ? '4px solid rgba(239,68,68,0.7)'
                                : '4px solid #1F1F1F',
                              transition: 'border-color 0.2s'
                            }}
                            aria-describedby={errors?.name ? 'error-name' : undefined}
                          />
                        </div>
                        <AnimatePresence>
                          {errors?.name && (
                            <motion.p
                              id="error-name"
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.2, ease: 'easeOut' }}
                              className="text-xs text-red-400 pl-1"
                            >
                              {errors?.name}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-email"
                          className="text-xs font-bold tracking-widest uppercase"
                          style={{ color: '#9B59D6' }}
                        >
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail
                            size={15}
                            strokeWidth={2}
                            className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                            style={{ color: '#6B3A8A' }}
                          />
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={form?.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            className="w-full pl-11 pr-4 py-4 text-sm text-white placeholder-zinc-600 bg-zinc-900 rounded-sm outline-none transition-all duration-200"
                            style={{
                              border: errors?.email
                                ? '4px solid rgba(239,68,68,0.7)'
                                : '4px solid #1F1F1F'
                            }}
                            aria-describedby={errors?.email ? 'error-email' : undefined}
                          />
                        </div>
                        <AnimatePresence>
                          {errors?.email && (
                            <motion.p
                              id="error-email"
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.2, ease: 'easeOut' }}
                              className="text-xs text-red-400 pl-1"
                            >
                              {errors?.email}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-message"
                          className="text-xs font-bold tracking-widest uppercase"
                          style={{ color: '#9B59D6' }}
                        >
                          Your Message
                        </label>
                        <div className="relative">
                          <MessageCircle
                            size={15}
                            strokeWidth={2}
                            className="absolute left-4 top-4 pointer-events-none"
                            style={{ color: '#6B3A8A' }}
                          />
                          <textarea
                            id="contact-message"
                            name="message"
                            rows={5}
                            value={form?.message}
                            onChange={handleChange}
                            placeholder="Describe your project, quantity, material preferences..."
                            className="w-full pl-11 pr-4 py-4 text-sm text-white placeholder-zinc-600 bg-zinc-900 rounded-sm outline-none resize-none transition-all duration-200"
                            style={{
                              border: errors?.message
                                ? '4px solid rgba(239,68,68,0.7)'
                                : '4px solid #1F1F1F'
                            }}
                            aria-describedby={errors?.message ? 'error-message' : undefined}
                          />
                        </div>
                        <AnimatePresence>
                          {errors?.message && (
                            <motion.p
                              id="error-message"
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.2, ease: 'easeOut' }}
                              className="text-xs text-red-400 pl-1"
                            >
                              {errors?.message}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={loading ? {} : { scale: 1.03 }}
                        whileTap={loading ? {} : { scale: 0.97 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className="flex items-center justify-center gap-3 w-full py-4 px-8 font-bold text-sm text-white tracking-widest uppercase rounded-sm disabled:opacity-60 disabled:cursor-not-allowed"
                        style={{
                          background: loading
                            ? '#5A2490'
                            : '#7B2FBE',
                          border: '4px solid #7B2FBE',
                          boxShadow: loading ? 'none' : '0 4px 24px 0 rgba(123,47,190,0.4)'
                        }}
                        aria-label="Submit contact form"
                      >
                        {loading ? (
                          <>
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ repeat: Infinity, duration: 0.85, ease: 'linear' }}
                              className="inline-block w-4 h-4 rounded-full border-2 border-white border-t-transparent"
                            />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={16} strokeWidth={2.2} />
                            Send Message
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
