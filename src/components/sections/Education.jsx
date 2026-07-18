import { motion } from 'framer-motion'
import { FaGraduationCap, FaCalendarAlt, FaStar } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import { education } from '../../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="bg-white">
      <div className="section-container">
        <SectionTitle
          label="Education"
          title="Academic Background"
          subtitle="Currently pursuing a Bachelor's degree in Software Engineering with a focus on real-world applications."
        />

        <div className="max-w-3xl mx-auto">
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="glass-hover rounded-2xl overflow-hidden"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${edu.color} p-6 relative overflow-hidden`}>
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      'linear-gradient(45deg, white 1px, transparent 1px), linear-gradient(-45deg, white 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-md">
                    <FaGraduationCap size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl">{edu.institution}</h3>
                    <p className="text-white/80 text-sm mt-0.5">{edu.degree}</p>
                    <div className="flex items-center gap-2 mt-1.5 text-white/60 text-xs">
                      <FaCalendarAlt size={10} />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 grid sm:grid-cols-2 gap-5">
                {/* GPA */}
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <FaStar size={16} className="text-amber-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-mono uppercase tracking-wide">Current GPA</p>
                    <p className="text-2xl font-black text-slate-800 mt-0.5">{edu.gpa}</p>
                    <p className="text-xs text-slate-400">Undergraduate</p>
                  </div>
                </div>

                {/* Domains */}
                <div>
                  <p className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-3">Key Domains</p>
                  <ul className="space-y-2">
                    {edu.domains.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
