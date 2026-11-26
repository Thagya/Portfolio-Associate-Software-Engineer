import { motion } from 'framer-motion'
import {
  SiPython, SiPytorch, SiReact, SiSpringboot, SiMysql, SiJsonwebtokens,
} from 'react-icons/si'
import { FaBrain, FaGithub, FaHotel, FaExternalLinkAlt, FaBook } from 'react-icons/fa'
import { MdScience } from 'react-icons/md'
import SectionTitle from '../ui/SectionTitle'
import { academicProjects } from '../../data/portfolioData'

const projectIconMap = { FaBrain, FaHotel }

const techIconMap = {
  Python: { icon: SiPython, color: '#3b82f6' },
  PyTorch: { icon: SiPytorch, color: '#f97316' },
  'Mamba (SSM)': { icon: FaBrain, color: '#7c3aed' },
  'React.js': { icon: SiReact, color: '#06b6d4' },
  'React Native': { icon: SiReact, color: '#3b82f6' },
  'Spring Boot': { icon: SiSpringboot, color: '#16a34a' },
  JWT: { icon: SiJsonwebtokens, color: '#d97706' },
  MySQL: { icon: SiMysql, color: '#0284c7' },
}

function TechIconBadge({ tech }) {
  const entry = techIconMap[tech]
  const Icon = entry?.icon
  return (
    <div
      title={tech}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border"
      style={{
        background: `${entry?.color ?? '#7c3aed'}10`,
        borderColor: `${entry?.color ?? '#7c3aed'}25`,
        color: entry?.color ?? '#6d28d9',
      }}
    >
      {Icon && <Icon size={12} />}
      <span>{tech}</span>
    </div>
  )
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Projects() {
  return (
    <section id="projects" className="bg-white">
      <div className="section-container">
        <SectionTitle
          label="Academic Projects"
          title="What I've Built"
          subtitle="Research and engineering projects built outside the internship from AI systems to full-stack applications."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid md:grid-cols-2 gap-7"
        >
          {academicProjects.map((project) => {
            const ProjectIcon = projectIconMap[project.iconName]
            return (
              <motion.article
                key={project.id}
                variants={cardVariants}
                className="glass-hover rounded-2xl overflow-hidden group flex flex-col"
              >
                {/* Gradient header */}
                <div className={`bg-gradient-to-r ${project.color} p-6 relative overflow-hidden`}>
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
                      backgroundSize: '30px 30px',
                    }}
                  />
                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200">
                        {ProjectIcon && <ProjectIcon size={22} className="text-white" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-white font-bold text-lg">{project.name}</h3>
                          {project.status === 'ongoing' && (
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full border bg-green-400/20 text-green-100 border-green-300/30">
                              ● In Progress
                            </span>
                          )}
                        </div>
                        <p className="text-white/70 text-xs mt-0.5">{project.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" title="Live Site"
                          className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                          <FaExternalLinkAlt size={12} />
                        </a>
                      )}
                      {project.docs && (
                        <a href={project.docs} target="_blank" rel="noopener noreferrer" title="Docs"
                          className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                          <FaBook size={13} />
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" title="GitHub"
                          className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                          <FaGithub size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="relative z-10 flex items-center gap-3 mt-4">
                    <span className="text-white/60 text-xs font-mono">{project.period}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/15 text-white/80 flex items-center gap-1.5">
                      <MdScience size={11} />
                      {project.highlight}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1 gap-4">
                  <p className="text-slate-600 text-sm leading-relaxed">{project.description}</p>

                  <div>
                    <p className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-2">Contributions</p>
                    <ul className="space-y-1.5">
                      {project.contributions.map((c, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                          <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: project.accent }} />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-1">
                    <p className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-2">Tech Stack</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => <TechIconBadge key={t} tech={t} />)}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
