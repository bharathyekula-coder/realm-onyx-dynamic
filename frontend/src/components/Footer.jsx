import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const SOCIAL_LINKS = [
  { name: 'Instagram', icon: 'Instagram', href: '#' },
  { name: 'Twitter', icon: 'Twitter', href: '#' },
  { name: 'Linkedin', icon: 'Linkedin', href: '#' },
  { name: 'Youtube', icon: 'Youtube', href: '#' },
];

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

export default function Footer({ footer_links }) {
  const links = footer_links ?? [
    { label: 'Privacy Policy', route: '/privacy' },
    { label: 'Terms of Service', route: '/terms' },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-black z-30 border-t-4" style={undefined}>
      <div className="absolute inset-x-0 top-0 h-1 bg-[#7B2FBE]" />

      <motion.div
        className="max-w-screen-xl mx-auto px-6 py-6 flex flex-col items-center gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        <motion.div variants={itemVariants}>
          <span className="text-lg font-bold tracking-widest text-white font-inter uppercase select-none">
            Dhanvika
            <span className="text-[#7B2FBE]">.</span>
            Designs
          </span>
        </motion.div>

        <motion.div className="flex items-center gap-6" variants={itemVariants}>
          {SOCIAL_LINKS.map((social) => {
            const SocialIcon = Icons[social.icon] || Icons['HelpCircle'];
            return (
              <motion.a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="text-white transition-colors duration-200"
                whileHover={{ scale: 1.2, color: '#7B2FBE' }}
                whileTap={{ scale: 0.95 }}
              >
                <SocialIcon size={20} strokeWidth={1.75} />
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 md:gap-8"
          variants={itemVariants}
        >
          {links.map((link) => (
            <motion.a
              key={link?.label}
              href={link?.route ?? '#'}
              className="text-xs font-inter font-medium tracking-widest uppercase text-white/50 hover:text-[#7B2FBE] transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
            >
              {link?.label}
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="w-full h-px bg-white/10"
        />

        <motion.p
          variants={itemVariants}
          className="text-xs font-inter text-white/30 tracking-widest text-center"
        >
          &copy; {currentYear} Dhanvika Designs and Prints. All rights reserved.
        </motion.p>
      </motion.div>
    </footer>
  );
}