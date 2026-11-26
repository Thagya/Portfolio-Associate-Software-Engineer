import { motion } from 'framer-motion'
import {
  FaBriefcase, FaCalendarAlt, FaMapMarkerAlt,
  FaExternalLinkAlt, FaCheckCircle,
  FaBook, FaTicketAlt, FaPlane,
} from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import { experience } from '../../data/portfolioData'

const projectIconMap = { FaBook, FaTicketAlt, FaPlane }

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}
const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function ProjectCard({ project, index }) {
  const Icon = projectIconMap[project.iconName]
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-hover rounded-2xl p-5 group"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-200`}>
            {Icon && <Icon size={17} className="text-white" />}
          </div>
          <div>
            <h4 className="text-slate-800 font-bold text-sm leading-tight">{project.name}</h4>
            <p className="text-slate-400 text-xs mt-0.5 font-mono">{project.type}</p>
          </div>
        </div>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-600 transition-colors px-2 py-1 rounded-lg hover:bg-blue-50 flex-shrink-0"
          >
            <FaExternalLinkAlt size={10} />
            Live
          </a>
        )}
      </div>

      <p className="text-slate-500 text-xs leading-relaxed mb-3">{project.description}</p>

      <ul className="space-y-1.5 mb-4">
        {project.contributions.map((c, i) => (
          <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
            <FaCheckCircle size={11} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>{c}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span key={t} className="tech-badge">{t}</span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="bg-slate-50">
      <div className="section-container">
        <SectionTitle
          label="Experience"
          title="Where I've Worked"
          subtitle="Hands-on experience building production applications at Blue Matrix, from internship through my current role as an Associate Software Engineer."
        />

        <div className="relative">
          <div className="absolute left-0 md:left-7 top-0 bottom-0 w-px bg-gradient-to-b from-blue-400 to-transparent hidden md:block" />

          <div className="space-y-12">
            {experience.map((job) => (
              <motion.div
                key={job.id}
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-80px' }}
                className="relative"
              >
                <div className="hidden md:flex absolute -left-1.5 top-1.5 z-10">
                  <div className="w-4 h-4 rounded-full bg-blue-600 shadow-md shadow-blue-200" />
                  <div className="absolute w-8 h-8 rounded-full bg-blue-200/50 animate-ping" />
                </div>

                <div className="md:pl-16">
                  <motion.div variants={itemVariants} className="glass rounded-2xl p-6 mb-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-md">
                          <FaBriefcase size={18} className="text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-800">{job.role}</h3>
                          <p className="text-blue-700 font-semibold">{job.company}</p>
                          <div className="flex flex-wrap items-center gap-4 mt-1.5 text-sm text-slate-500">
                            <span className="flex items-center gap-1.5"><FaCalendarAlt size={11} />{job.period}</span>
                            <span className="flex items-center gap-1.5"><FaMapMarkerAlt size={11} />{job.location}</span>
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 border border-blue-100 text-blue-700 self-start sm:self-center">
                        {job.employmentType}
                      </span>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed mt-4 sm:pl-16">{job.description}</p>
                    <div className="flex flex-wrap gap-2 mt-3 sm:pl-16">
                      {job.techHighlights.map((t) => (
                        <span key={t} className="tech-badge">{t}</span>
                      ))}
                    </div>
                  </motion.div>

                  <div>
                    <div
                      className={
                        job.projects.length > 1
                          ? 'grid md:grid-cols-2 xl:grid-cols-3 gap-4'
                          : 'grid grid-cols-1 gap-4 md:max-w-md'
                      }
                    >
                      {job.projects.map((project, i) => (
                        <ProjectCard key={project.id} project={project} index={i} />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
