import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultMaterials = [
  {
    id: 'pla',
    iconName: 'Layers',
    label: 'PLA Filament',
    description:
      'Biodegradable, easy to print, and available in a vast color range. Ideal for prototypes, display models, and everyday functional parts.',
  },
  {
    id: 'abs',
    iconName: 'Zap',
    label: 'ABS Filament',
    description:
      'High-impact resistance and heat tolerance. Perfect for enclosures, automotive components, and durable end-use mechanical parts.',
  },
  {
    id: 'petg',
    iconName: 'Hexagon',
    label: 'PETG Filament',
    description:
      'Combines PLA ease-of-use with ABS toughness. Food-safe options available. Excellent for transparent prints and flexible assemblies.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

function MaterialCard({ material }) {
  const IconComponent = Icons[material?.iconName] || Icons['HelpCircle'];

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        scale: 1.03,
        boxShadow: '0 0 0 2px #7B2FBE, 0 8px 40px 0 rgba(123,47,190,0.45)',
      }}
      className="flex flex-col items-center text-center bg-[#181823] border border-[#422466] rounded-[4px] p-6 cursor-default select-none"
    >
      <div className="flex items-center justify-center w-14 h-14 mb-5 rounded-[4px] bg-[#2E1641]">
        <IconComponent size={28} strokeWidth={1.6} className="text-[#7B2FBE]" />
      </div>

      <h3 className="text-white font-bold text-base tracking-wide uppercase mb-3 font-inter">
        {material?.label}
      </h3>

      <p className="text-[#b89fd4] text-sm leading-relaxed font-inter">
        {material?.description}
      </p>
    </motion.div>
  );
}

function MaterialsSection({ materials }) {
  const items = Array.isArray(materials) && materials.length > 0 ? materials : defaultMaterials;

  return (
    <section
      id="materials"
      className="relative w-full py-20 md:py-28 overflow-hidden bg-[#0e0e16]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={undefined}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[1px] bg-gradient-to-r from-transparent via-[#7B2FBE] to-transparent opacity-40" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[1px] bg-gradient-to-r from-transparent via-[#7B2FBE] to-transparent opacity-20" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={headingVariants} className="mb-12 md:mb-16">
            <p className="text-[#7B2FBE] text-xs font-bold uppercase tracking-[0.2em] mb-3 font-inter">
              Filament Materials
            </p>
            <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight font-inter">
              Built With the Right Material
            </h2>
            <div className="mt-4 w-12 h-[3px] bg-[#7B2FBE] rounded-[2px]" />
            <p className="mt-5 text-[#b89fd4] text-sm md:text-base max-w-xl leading-relaxed font-inter">
              Every Dhanvika Designs print is matched to the optimal filament for your application —
              strength, aesthetics, and precision dialed in from the start.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items?.map((material) => (
              <MaterialCard key={material?.id} material={material} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default MaterialsSection;
