import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import imgDualName from '../assets/3d_printed_nameplate_custom.jpg';
import imgBrakelight2 from '../assets/automotive_brake_disc_caliper.jpg';
import imgDualStatue from '../assets/3d_printed_couple_figurines.jpg';
import imgLitho from '../assets/3d_printed_cube_lamp_portrait.jpg';
import imgMoonLamp from '../assets/3d_printed_moon_lamp_glowing.jpg';
import imgStatue from '../assets/3d_printed_commemorative_bust_sculpture.jpg';

const DEFAULT_ITEMS = [
  {
    id: 'default-1',
    title: 'Personalized 3D Nameplates',
    category: 'Custom Nameplates',
    image: imgDualName,
    colSpan: 'col-span-1 md:col-span-2 row-span-1 md:row-span-2',
  },
  {
    id: 'default-2',
    title: 'High-Performance Brake System',
    category: 'Industrial Prototyping',
    image: imgBrakelight2,
    colSpan: 'col-span-1',
  },
  {
    id: 'default-3',
    title: 'Custom Couple Figurines',
    category: '3D Statues & Figurines',
    image: imgDualStatue,
    colSpan: 'col-span-1',
  },
  {
    id: 'default-4',
    title: 'Musician Portrait Cube Lamp',
    category: 'Personalized Lamps',
    image: imgLitho,
    colSpan: 'col-span-1',
  },
  {
    id: 'default-5',
    title: 'Romantic Moon Lamp',
    category: 'Personalized Lamps',
    image: imgMoonLamp,
    colSpan: 'col-span-1',
  },
  {
    id: 'default-6',
    title: 'Commemorative Bust Sculpture',
    category: '3D Statues & Figurines',
    image: imgStatue,
    colSpan: 'col-span-1',
  },
];

function LightboxModal({ item, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="relative max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full max-h-[80vh] object-contain bg-[#111]"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
            <p className="text-[#9B33F5] text-sm font-medium uppercase tracking-widest mb-1">
              {item.category}
            </p>
            <h3 className="text-white text-2xl font-bold">{item.title}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-[#7A00E6] transition-colors duration-200"
          >
            ✕
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function GallerySection() {
  const [adminItems, setAdminItems] = useState([]);
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('dhanvika_gallery_items');
      if (stored) setAdminItems(JSON.parse(stored));
    } catch {
      setAdminItems([]);
    }
  }, []);

  const allItems = [...DEFAULT_ITEMS, ...adminItems];

  return (
    <section id="gallery" className="w-full bg-[#050505] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block text-[#9B33F5] text-sm font-semibold tracking-[0.25em] uppercase mb-3"
          >
            Real Work. Real Precision.
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Our <span className="text-[#7A00E6]">Portfolio</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            From personalized nameplates and couple figurines to industrial brake components — every print is a testament to precision.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:auto-rows-[280px]">
          {allItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className={`group relative overflow-hidden rounded-2xl bg-[#111] cursor-pointer ${item.colSpan ?? 'col-span-1'}`}
              onClick={() => setLightboxItem(item)}
            >
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 z-10" />
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent z-20 pointer-events-none" />
              <div className="absolute bottom-0 left-0 p-5 z-30">
                <p className="text-[#9B33F5] text-xs font-semibold uppercase tracking-widest mb-1">
                  {item.category}
                </p>
                <h3 className="text-white text-lg font-semibold leading-snug">
                  {item.title}
                </h3>
              </div>
              <div className="absolute top-4 right-4 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="bg-[#7A00E6]/80 text-white text-xs px-3 py-1 rounded-full">
                  View Full
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
      )}
    </section>
  );
}
