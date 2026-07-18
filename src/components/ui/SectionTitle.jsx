import { motion } from 'framer-motion'

export default function SectionTitle({ label, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="text-center mb-10 md:mb-12"
    >
      <span className="inline-block text-[10px] sm:text-xs font-mono font-semibold tracking-widest uppercase text-blue-700 mb-3 px-3 py-1 rounded-full border border-blue-200 bg-blue-50">
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-3 tracking-tight">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && (
        <p className="text-slate-500 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
