import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import industrialPrinterImg from '../assets/industrial_3d_printer.jpg';

const ArrowRight = Icons['ArrowRight'] || Icons['HelpCircle'];
const Zap = Icons['Zap'] || Icons['HelpCircle'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
};

const imageVariants = {
  hidden: { opacity: 0, x: 48, scale: 0.97 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.85, ease: 'easeOut', delay: 0.3 },
  },
};

export default function HeroSection({
  headline,
  subheadline,
  primary_cta,
  secondary_cta,
  hero_image,
}) {
  const [imgError, setImgError] = useState(false);
  const [primaryHovered, setPrimaryHovered] = useState(false);
  const [secondaryHovered, setSecondaryHovered] = useState(false);

  const resolvedHeadline = headline || 'Precision 3D Printing. Engineered to Impress.';
  const resolvedSubheadline =
    subheadline ||
    'Powered by Bambu Lab P1S — delivering industrial-grade prints with Royal Violet precision for creators, engineers, and visionaries.';
  const resolvedPrimary = primary_cta || 'Get a Free Quote';
  const resolvedSecondary = secondary_cta || 'View Our Work';

  const headlineParts = resolvedHeadline.split('.');
  const mainHeadline = headlineParts?.[0] ? headlineParts[0].trim() : resolvedHeadline;
  const accentHeadline = headlineParts?.[1] ? headlineParts[1].trim() + '.' : '';

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center overflow-hidden"
    >
      <div
        className="absolute inset-0 z-0"
        style={{}}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0010] to-[#2E1641]" />
        <div className="absolute inset-0 opacity-[0.04] bg-[repeating-linear-gradient(0deg,transparent,transparent_47px,rgba(123,47,190,0.6)_47px,rgba(123,47,190,0.6)_48px),repeating-linear-gradient(90deg,transparent,transparent_47px,rgba(123,47,190,0.6)_47px,rgba(123,47,190,0.6)_48px)]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7B2FBE] to-transparent opacity-60" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7B2FBE] to-transparent opacity-30" />
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#7B2FBE] opacity-[0.07] blur-3xl" />
        <div className="absolute -bottom-20 right-0 w-80 h-80 rounded-full bg-[#7B2FBE] opacity-[0.09] blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-10 lg:px-12 py-24 md:py-32">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div
            className="flex-1 flex flex-col gap-8 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border border-[#7B2FBE] border-opacity-60 bg-[#7B2FBE] bg-opacity-10 text-[#a855f7] text-xs font-semibold uppercase tracking-[0.2em] font-inter">
                <Zap size={11} className="text-[#7B2FBE]" />
                Bambu Lab P1S Powered
              </span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col gap-3">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black uppercase leading-[1.04] tracking-tight text-white font-inter">
                {mainHeadline}
              </h1>
              {accentHeadline && (
                <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black uppercase leading-[1.04] tracking-tight font-inter" style={{}}>
                  <span
                    className="text-transparent bg-clip-text"
                    style={{ backgroundImage: 'linear-gradient(90deg, #7B2FBE 0%, #b06ef3 100%)' }}
                  >
                    {accentHeadline}
                  </span>
                </h1>
              )}
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-gray-400 leading-relaxed max-w-lg font-inter font-normal"
            >
              {resolvedSubheadline}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <motion.button
                onHoverStart={() => setPrimaryHovered(true)}
                onHoverEnd={() => setPrimaryHovered(false)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#7B2FBE] text-white text-sm font-bold uppercase tracking-[0.12em] font-inter overflow-hidden cursor-pointer border-0 outline-none"
                style={{ boxShadow: primaryHovered ? '0 0 32px 6px rgba(123,47,190,0.55), 0 4px 24px rgba(123,47,190,0.4)' : '0 2px 16px rgba(123,47,190,0.25)' }}
                aria-label={resolvedPrimary}
              >
                <span>{resolvedPrimary}</span>
                <ArrowRight size={16} />
              </motion.button>

              <motion.button
                onHoverStart={() => setSecondaryHovered(true)}
                onHoverEnd={() => setSecondaryHovered(false)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-transparent text-white text-sm font-bold uppercase tracking-[0.12em] font-inter cursor-pointer outline-none"
                style={{
                  border: '1.5px solid rgba(255,255,255,0.55)',
                  boxShadow: secondaryHovered ? '0 0 20px 2px rgba(255,255,255,0.08)' : 'none',
                }}
                aria-label={resolvedSecondary}
              >
                <span>{resolvedSecondary}</span>
              </motion.button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6 pt-4 border-t border-white border-opacity-[0.07]"
            >
              {[
                { value: '500+', label: 'Projects Delivered' },
                { value: '0.05mm', label: 'Layer Resolution' },
                { value: '48hr', label: 'Turnaround' },
              ].map((stat) => (
                <div key={stat?.label} className="flex flex-col gap-0.5">
                  <span className="text-xl md:text-2xl font-black text-white font-inter tracking-tight">
                    {stat?.value}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-gray-500 font-inter">
                    {stat?.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="flex-shrink-0 w-full lg:w-auto flex items-center justify-center"
          >
            <div
              className="relative rounded-sm overflow-hidden"
              style={{
                maxWidth: 480,
                width: '100%',
                padding: '3px',
                background: 'linear-gradient(135deg, rgba(123,47,190,0.7) 0%, rgba(46,22,65,0.3) 60%, rgba(123,47,190,0.5) 100%)',
                boxShadow: '0 0 48px 8px rgba(123,47,190,0.28), 0 8px 40px rgba(0,0,0,0.7)',
              }}
            >
              <div className="relative rounded-sm overflow-hidden bg-black">
                {!imgError ? (
                  <img
                    src={hero_image || industrialPrinterImg}
                    alt="Dhanvika Designs and Prints — Industrial 3D Printer"
                    className="w-full h-auto object-cover block"
                    style={{ maxHeight: 520, filter: 'contrast(1.08) brightness(0.88) saturate(0.9)' }}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full flex items-center justify-center bg-[#0d0014]" style={{ height: 420 }}>
                    <span className="text-gray-600 text-sm font-inter uppercase tracking-widest">Image Unavailable</span>
                  </div>
                )}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%), linear-gradient(to right, rgba(123,47,190,0.08) 0%, transparent 60%)',
                  }}
                />
                <div
                  className="absolute inset-0 pointer-events-none rounded-sm"
                  style={{
                    boxShadow: 'inset 0 0 0 1px rgba(123,47,190,0.18)',
                  }}
                />
              </div>
              <div
                className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#7B2FBE] rounded-tl-sm pointer-events-none"
              />
              <div
                className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#7B2FBE] rounded-tr-sm pointer-events-none"
              />
              <div
                className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#7B2FBE] rounded-bl-sm pointer-events-none"
              />
              <div
                className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#7B2FBE] rounded-br-sm pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-[#7B2FBE] to-transparent"
        />
      </div>
    </section>
  );
}