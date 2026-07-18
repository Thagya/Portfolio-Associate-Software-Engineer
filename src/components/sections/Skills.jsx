import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaPaintBrush,
  FaServer,
  FaDatabase,
  FaCode,
  FaCloud,
  FaBrain,
  FaMicrochip,
} from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import { skills } from '../../data/portfolioData'

const iconMap = {
  FaPaintBrush,
  FaServer,
  FaDatabase,
  FaCode,
  FaCloud,
  FaBrain,
  FaMicrochip,
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(null)
  const filtered = activeCategory ? skills.filter((s) => s.category === activeCategory) : skills

  return (
    <section id="skills" className="bg-slate-50">
      <div className="section-container">
        <SectionTitle
          label="Skills"
          title="What I Work With"
          subtitle="A broad toolkit built through real-world projects from pixel-perfect frontends to robust backend APIs."
        />

        {/* Category filter — horizontal scroll on mobile */}
        <div className="flex gap-2 mb-10 overflow-x-auto pb-1 md:flex-wrap md:justify-center md:overflow-visible scrollbar-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <button
            onClick={() => setActiveCategory(null)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeCategory === null
                ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-blue-200'
            }`}
          >
            All
          </button>
          {skills.map((s) => {
            const Icon = iconMap[s.iconName]
            return (
              <button
                key={s.category}
                onClick={() => setActiveCategory(s.category === activeCategory ? null : s.category)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeCategory === s.category
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-blue-200'
                }`}
              >
                {Icon && <Icon size={12} />}
                {s.category}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory ?? 'all'}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filtered.map((category) => {
              const Icon = iconMap[category.iconName]
              return (
                <motion.div
                  key={category.category}
                  variants={itemVariants}
                  className="glass-hover rounded-2xl p-5 group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200`}>
                      {Icon && <Icon size={17} className="text-white" />}
                    </div>
                    <div>
                      <h3 className="text-slate-800 font-semibold">{category.category}</h3>
                      <p className="text-slate-400 text-xs">{category.items.length} skills</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <motion.span key={skill} whileHover={{ scale: 1.05 }} className="tech-badge cursor-default">
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 bg-white border border-slate-200 rounded-2xl p-7 shadow-sm"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '6+', label: 'Programming Languages' },
              { value: '5+', label: 'Frontend Technologies' },
              { value: '4+', label: 'Backend Frameworks' },
              { value: '3+', label: 'Database Systems' },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="text-3xl font-black gradient-text">{value}</span>
                <span className="text-slate-500 text-sm">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
