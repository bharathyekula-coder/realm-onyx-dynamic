import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const MATERIALS = [
  { value: '', label: 'Select a material...' },
  { value: 'pla', label: 'PLA — Standard Plastic' },
  { value: 'abs', label: 'ABS — Heat Resistant Plastic' },
  { value: 'petg', label: 'PETG — Flexible & Durable' },
  { value: 'resin', label: 'Resin — Ultra-Detail Finish' },
  { value: 'nylon', label: 'Nylon — Industrial Grade' },
  { value: 'carbon', label: 'Carbon Fiber Composite' },
  { value: 'tpu', label: 'TPU — Flexible Rubber-like' },
];

const SIZES = [
  { value: '', label: 'Select a size...' },
  { value: 'micro', label: 'Micro — Under 1 inch' },
  { value: '1-3in', label: 'Small — 1 to 3 inches' },
  { value: '3-6in', label: 'Medium — 3 to 6 inches' },
  { value: '6-10in', label: 'Large — 6 to 10 inches' },
  { value: '10-15in', label: 'X-Large — 10 to 15 inches' },
  { value: '15-24in', label: 'XX-Large — 15 to 24 inches' },
  { value: 'custom', label: 'Custom Size (describe below)' },
];

const ACCEPTED_TYPES = '.stl,.jpg,.jpeg,.png';

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', staggerChildren: 0.08 },
  },
};

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.38, ease: 'easeOut' } },
  exit: { opacity: 0, scale: 0.88, transition: { duration: 0.28, ease: 'easeIn' } },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

function QuoteForm({ on_submit }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    description: '',
    material: '',
    size: '',
    file: null,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const CheckCircleIcon = Icons['CheckCircle'] || Icons['HelpCircle'];
  const UploadIcon = Icons['Upload'] || Icons['HelpCircle'];
  const XIcon = Icons['X'] || Icons['HelpCircle'];
  const FileIcon = Icons['File'] || Icons['HelpCircle'];
  const SendIcon = Icons['Send'] || Icons['HelpCircle'];
  const LoaderIcon = Icons['Loader2'] || Icons['HelpCircle'];

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!form.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.description.trim()) next.description = 'Project description is required.';
    if (!form.material) next.material = 'Please select a material.';
    if (!form.size) next.size = 'Please select a product size.';
    return next;
  }

  function handleChange(e) {
    const { name, value } = e.currentTarget;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleFileChange(e) {
    const file = e.currentTarget.files?.[0] || null;
    setForm((prev) => ({ ...prev, file }));
  }

  function clearFile() {
    setForm((prev) => ({ ...prev, file: null }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    await new Promise((res) => setTimeout(res, 900));
    setLoading(false);

    // Build WhatsApp pre-filled message with order details
    const materialLabel = MATERIALS.find((m) => m.value === form.material)?.label || form.material;
    const sizeLabel = SIZES.find((s) => s.value === form.size)?.label || form.size;
    const waMessage = [
      `Hello Dhanvika Designs & Prints! I'd like to request a quote:`,
      ``,
      `*Name:* ${form.name}`,
      `*Email:* ${form.email}`,
      `*Material:* ${materialLabel}`,
      `*Product Size:* ${sizeLabel}`,
      `*Project Description:*`,
      form.description,
      form.file ? `*Attached File:* ${form.file.name} (will send separately)` : '',
    ]
      .filter((line) => line !== undefined)
      .join('\n');

    const waUrl = `https://wa.me/918247757436?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setSuccess(true);
    on_submit?.(form);
  }

  function handleModalClose() {
    setSuccess(false);
    setForm({ name: '', email: '', description: '', material: '', size: '', file: null });
    setErrors({});
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  return (
    <section id="get-a-quote" className="w-full bg-black py-20 px-4">
      <motion.div
        className="max-w-screen-xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <motion.div variants={fieldVariants} className="mb-10">
          <p className="text-xs font-bold tracking-[0.25em] text-[#7B2FBE] uppercase mb-3">
            Dhanvika Designs & Prints
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight font-inter">
            Request a Quote
          </h2>
          <p className="mt-3 text-zinc-400 text-base max-w-xl">
            Tell us about your 3D printing project. We'll respond within 24 hours with a detailed estimate.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          variants={fieldVariants}
          className="bg-black border-[4px] border-[#7B2FBE] p-8 md:p-10"
          style={{ boxShadow: '0 0 40px 0 rgba(123,47,190,0.18)' }}
          noValidate
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div variants={fieldVariants} className="flex flex-col gap-2">
              <label className="text-white text-xs font-bold tracking-widest uppercase">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Arjun Mehta"
                className="bg-zinc-950 text-white placeholder-zinc-600 border-2 border-zinc-700 focus:border-[#7B2FBE] outline-none px-4 py-4 text-sm font-inter transition-colors duration-200 rounded-none w-full"
                autoComplete="name"
              />
              {errors.name && (
                <span className="text-red-400 text-xs mt-1">{errors.name}</span>
              )}
            </motion.div>

            <motion.div variants={fieldVariants} className="flex flex-col gap-2">
              <label className="text-white text-xs font-bold tracking-widest uppercase">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="e.g. arjun@studio.com"
                className="bg-zinc-950 text-white placeholder-zinc-600 border-2 border-zinc-700 focus:border-[#7B2FBE] outline-none px-4 py-4 text-sm font-inter transition-colors duration-200 rounded-none w-full"
                autoComplete="email"
              />
              {errors.email && (
                <span className="text-red-400 text-xs mt-1">{errors.email}</span>
              )}
            </motion.div>

            <motion.div variants={fieldVariants} className="flex flex-col gap-2 md:col-span-2">
              <label className="text-white text-xs font-bold tracking-widest uppercase">
                Project Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe your project: dimensions, quantity, finish quality, intended use..."
                rows={5}
                className="bg-zinc-950 text-white placeholder-zinc-600 border-2 border-zinc-700 focus:border-[#7B2FBE] outline-none px-4 py-4 text-sm font-inter transition-colors duration-200 rounded-none w-full resize-none"
              />
              {errors.description && (
                <span className="text-red-400 text-xs mt-1">{errors.description}</span>
              )}
            </motion.div>

            <motion.div variants={fieldVariants} className="flex flex-col gap-2">
              <label className="text-white text-xs font-bold tracking-widest uppercase">
                Material
              </label>
              <div className="relative">
                <select
                  name="material"
                  value={form.material}
                  onChange={handleChange}
                  className="appearance-none bg-zinc-950 text-white border-2 border-zinc-700 focus:border-[#7B2FBE] outline-none px-4 py-4 text-sm font-inter transition-colors duration-200 rounded-none w-full cursor-pointer"
                >
                  {MATERIALS.map((m) => (
                    <option key={m.value} value={m.value} disabled={m.value === ''} className="bg-zinc-950 text-white">
                      {m.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M1 1L6 7L11 1" stroke="#7B2FBE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              {errors.material && (
                <span className="text-red-400 text-xs mt-1">{errors.material}</span>
              )}
            </motion.div>

            <motion.div variants={fieldVariants} className="flex flex-col gap-2">
              <label className="text-white text-xs font-bold tracking-widest uppercase">
                Product Size (inches)
              </label>
              <div className="relative">
                <select
                  name="size"
                  value={form.size}
                  onChange={handleChange}
                  className="appearance-none bg-zinc-950 text-white border-2 border-zinc-700 focus:border-[#7B2FBE] outline-none px-4 py-4 text-sm font-inter transition-colors duration-200 rounded-none w-full cursor-pointer"
                >
                  {SIZES.map((s) => (
                    <option key={s.value} value={s.value} disabled={s.value === ''} className="bg-zinc-950 text-white">
                      {s.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M1 1L6 7L11 1" stroke="#7B2FBE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              {errors.size && (
                <span className="text-red-400 text-xs mt-1">{errors.size}</span>
              )}
            </motion.div>

            <motion.div variants={fieldVariants} className="flex flex-col gap-2">
              <label className="text-white text-xs font-bold tracking-widest uppercase">
                Upload File
              </label>
              <div className="flex flex-col gap-3">
                <motion.button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 border-2 border-dashed border-zinc-600 hover:border-[#7B2FBE] bg-zinc-950 px-5 py-4 text-sm text-zinc-300 hover:text-white transition-colors duration-200 cursor-pointer w-full text-left"
                >
                  <UploadIcon size={16} className="text-[#7B2FBE] shrink-0" />
                  <span className="font-inter">
                    {form.file ? 'Change file' : 'Choose file — STL, JPG, PNG'}
                  </span>
                </motion.button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={ACCEPTED_TYPES}
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label="Upload project file"
                />
                {form.file && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 px-3 py-2"
                  >
                    <FileIcon size={13} className="text-[#7B2FBE] shrink-0" />
                    <span className="text-zinc-300 text-xs font-inter truncate flex-1">
                      {form.file?.name}
                    </span>
                    <button
                      type="button"
                      onClick={clearFile}
                      className="text-zinc-500 hover:text-red-400 transition-colors duration-150 shrink-0"
                      aria-label="Remove file"
                    >
                      <XIcon size={13} />
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>

          <motion.div variants={fieldVariants} className="mt-10">
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={loading ? {} : { scale: 1.015, boxShadow: '0 0 32px 4px rgba(123,47,190,0.45)' }}
              whileTap={loading ? {} : { scale: 0.985 }}
              className="w-full h-14 bg-[#7B2FBE] hover:bg-[#6a25a8] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-3 transition-colors duration-200 rounded-none"
            >
              {loading ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="inline-flex"
                  >
                    <LoaderIcon size={18} />
                  </motion.span>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <SendIcon size={16} />
                  <span>Submit Quote Request</span>
                </>
              )}
            </motion.button>
          </motion.div>
        </motion.form>
      </motion.div>

      <AnimatePresence>
        {success && (
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4"
            onClick={handleModalClose}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="bg-black border-[4px] border-[#7B2FBE] p-10 max-w-md w-full flex flex-col items-center text-center"
              style={{ boxShadow: '0 0 60px 0 rgba(123,47,190,0.3)' }}
          >
              <div className="w-20 h-20 rounded-full border-2 border-[#7B2FBE] flex items-center justify-center mb-6">
                <CheckCircleIcon size={40} className="text-[#7B2FBE]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-inter tracking-tight">
                Quote Received
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8 font-inter">
                Thank you for reaching out to <span className="text-white font-semibold">Dhanvika Designs & Prints</span>. Our team will review your project details and respond within <span className="text-[#7B2FBE] font-semibold">24 hours</span> with a tailored estimate.
              </p>
              <motion.button
                onClick={handleModalClose}
                whileHover={{ scale: 1.03, boxShadow: '0 0 24px 4px rgba(123,47,190,0.4)' }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-4 bg-[#7B2FBE] hover:bg-[#6a25a8] text-white text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-200"
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default QuoteForm;
