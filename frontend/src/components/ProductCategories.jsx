import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import figurineImg from '../assets/3d_printed_figurine_detail.jpg';
import technologyImg from '../assets/3d_printing_technology.jpg';
import carbonImg from '../assets/carbon_fiber_filament_material.jpg';
import lampImg from '../assets/custom_3d_printed_lamp.jpg';

const DEFAULT_CATEGORIES = [
  {
    id: 1,
    title: 'Custom Figurines',
    description: 'precision miniatures',
    image: figurineImg,
    icon: 'Layers',
  },
  {
    id: 2,
    title: 'Functional Parts',
    description: 'engineering prototypes',
    image: technologyImg,
    icon: 'Settings2',
  },
  {
    id: 3,
    title: 'Carbon Composites',
    description: 'high-strength materials',
    image: carbonImg,
    icon: 'Zap',
  },
  {
    id: 4,
    title: 'Designer Decor',
    description: 'architectural lighting',
    image: lampImg,
    icon: 'Lightbulb',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

function CategoryCard({ category }) {
  const IconComponent = Icons[category?.icon] || Icons['HelpCircle'];

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        scale: 1.04,
        boxShadow: '0 0 0 2px #7B2FBE, 0 8px 40px 0 rgba(123,47,190,0.45)',
        transition: { duration: 0.22, ease: 'easeOut' },
      }}
      className="relative flex flex-col items-center bg-[#0d0d0f] border-[3px] border-[#7B2FBE] rounded-none cursor-pointer group overflow-hidden"
    >
      <div className="w-full h-40 overflow-hidden flex items-center justify-center bg-[#12071a] relative">
        <img
          src={category?.image}
          alt={category?.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
          style={{}}
          onError={(e) => {
            e.currentTarget.src = 'https://placehold.co/400x160/12071a/7B2FBE?text=Dhanvika';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(123,47,190,0.18)] via-transparent to-[rgba(13,13,15,0.72)] pointer-events-none" />
      </div>

      <div className="flex flex-col items-center w-full px-6 pt-5 pb-7 gap-3">
        <div className="flex items-center justify-center w-9 h-9 rounded-none border border-[#7B2FBE] bg-[#2E1641] mb-1">
          <IconComponent size={18} color="#7B2FBE" strokeWidth={2} />
        </div>

        <h3 className="text-white text-lg font-bold tracking-wide text-center leading-tight uppercase font-inter">
          {category?.title}
        </h3>

        <span
          className="text-[#7B2FBE] text-[11px] font-semibold tracking-[0.18em] text-center mt-1"
          style={{ fontVariant: 'small-caps' }}
        >
          {category?.description}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#7B2FBE] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}

function ProductCategories({ categories }) {
  const data = categories?.length > 0 ? categories : DEFAULT_CATEGORIES;

  return (
    <section
      id="product-categories"
      className="relative w-full bg-[#07030d] py-20 px-4 md:px-8 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[340px] rounded-full bg-[#7B2FBE] opacity-[0.07] blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[200px] bg-[#2E1641] opacity-[0.13] blur-2xl" />
        <div
          className="absolute inset-0"
          style={{}}
        />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-8 h-[3px] bg-[#7B2FBE]" />
            <span className="text-[#7B2FBE] text-[11px] font-semibold tracking-[0.22em] uppercase font-inter">
              Our Work
            </span>
          </div>
          <h2 className="text-white text-3xl md:text-5xl font-bold tracking-tight uppercase leading-none font-inter">
            Product{' '}
            <span className="text-[#7B2FBE]">Categories</span>
          </h2>
          <p className="mt-4 text-[#9ca3af] text-sm md:text-base max-w-xl font-inter tracking-wide">
            From precision miniatures to structural composites — every print engineered for excellence.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
        >
          {data?.map((category) => (
            <CategoryCard key={category?.id} category={category} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default ProductCategories;
