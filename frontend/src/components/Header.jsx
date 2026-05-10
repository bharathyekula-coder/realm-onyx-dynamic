import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_NAV_LINKS = [
  { label: 'Our Work', route: '#product-categories' },
  { label: 'Materials', route: '#materials' },
  { label: 'Get a Quote', route: '#get-a-quote' },
  { label: 'Contact', route: '#contact' },
];

const DEFAULT_LOGO_TEXT = 'Dhanvika Designs & Prints';

function Header({ logo_text = DEFAULT_LOGO_TEXT, nav_links = DEFAULT_NAV_LINKS }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  const MenuIcon = Icons['Menu'] || Icons['HelpCircle'];
  const XIcon = Icons['X'] || Icons['HelpCircle'];
  const PrinterIcon = Icons['Printer'] || Icons['HelpCircle'];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (route) => {
    setActiveLink(route);
    setMobileOpen(false);
  };

  const navVariants = {
    hidden: { opacity: 0, y: -18 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.18 + i * 0.07, duration: 0.38, ease: 'easeOut' },
    }),
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: 'auto', transition: { duration: 0.28, ease: 'easeOut' } },
    exit: { opacity: 0, height: 0, transition: { duration: 0.2, ease: 'easeIn' } },
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-black transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_4px_32px_0_rgba(123,47,190,0.18)]' : ''
      }`}
      style={{ borderBottom: '4px solid #2E1641' }}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-16">
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.42, ease: 'easeOut' }}
          className="flex items-center gap-3 group select-none"
          aria-label="Dhanvika Designs and Prints Home"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-none bg-[#7B2FBE] group-hover:bg-[#9b3fe0] transition-colors duration-200">
            <PrinterIcon size={17} color="#fff" strokeWidth={2.2} />
          </span>
          <span
            className="text-white font-extrabold tracking-[0.12em] uppercase text-[1.05rem] md:text-[1.18rem] leading-none font-inter"
            style={{ letterSpacing: '0.13em', fontFamily: '"Inter", "Arial", sans-serif' }}
          >
            {logo_text}
          </span>
        </motion.a>

        <nav className="hidden md:flex items-center gap-5" aria-label="Primary navigation">
          {(nav_links ?? DEFAULT_NAV_LINKS).map((link, i) => (
            <motion.a
              key={link?.route ?? i}
              href={link?.route ?? '#'}
              custom={i}
              variants={navVariants}
              initial="hidden"
              animate="visible"
              onClick={() => handleNavClick(link?.route ?? '')}
              className={`relative text-[#7B2FBE] text-sm font-semibold uppercase tracking-widest transition-colors duration-150 hover:text-[#b06aff] group ${
                activeLink === link?.route ? 'text-[#b06aff]' : ''
              }`}
              style={{ fontFamily: '"Inter", "Arial", sans-serif' }}
              aria-current={activeLink === link?.route ? 'page' : undefined}
            >
              {link?.label ?? ''}
              <span
                className={`absolute -bottom-1 left-0 h-[2px] bg-[#7B2FBE] transition-all duration-200 ${
                  activeLink === link?.route ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </motion.a>
          ))}
        </nav>

        <motion.button
          className="md:hidden flex items-center justify-center w-10 h-10 text-[#7B2FBE] hover:text-[#b06aff] transition-colors duration-150 focus:outline-none"
          onClick={() => setMobileOpen((prev) => !prev)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          {mobileOpen ? <XIcon size={22} strokeWidth={2.2} /> : <MenuIcon size={22} strokeWidth={2.2} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            key="mobile-nav"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden overflow-hidden bg-black"
            style={{ borderTop: '2px solid #2E1641' }}
            aria-label="Mobile navigation"
          >
            <ul className="flex flex-col px-6 py-4 gap-1">
              {(nav_links ?? DEFAULT_NAV_LINKS).map((link, i) => (
                <motion.li
                  key={link?.route ?? i}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.22, ease: 'easeOut' }}
                >
                  <a
                    href={link?.route ?? '#'}
                    onClick={() => handleNavClick(link?.route ?? '')}
                    className={`block py-3 text-sm font-semibold uppercase tracking-widest border-b transition-colors duration-150 ${
                      activeLink === link?.route
                        ? 'text-[#b06aff] border-[#7B2FBE]'
                        : 'text-[#7B2FBE] border-[#2E1641] hover:text-[#b06aff]'
                    }`}
                    style={{ fontFamily: '"Inter", "Arial", sans-serif' }}
                    aria-current={activeLink === link?.route ? 'page' : undefined}
                  >
                    {link?.label ?? ''}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
