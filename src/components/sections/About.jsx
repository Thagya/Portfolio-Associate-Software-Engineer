import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaLinkedinIn, FaGraduationCap, FaBriefcase, FaTools } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import { personal } from '../../data/portfolioData'

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const infoCards = [
  { icon: FaMapMarkerAlt, label: 'Location', value: personal.location, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  { icon: FaEnvelope, label: 'Email', value: personal.email, href: `mailto:${personal.email}`, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  { icon: FaPhone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}`, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  { icon: FaLinkedinIn, label: 'LinkedIn', value: 'linkedin.com/Thagya', href: personal.linkedin, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
]

const highlights = [
  { icon: FaBriefcase, value: '10mo+', label: 'Professional Experience', color: 'from-blue-500 to-blue-700' },
  { icon: FaGraduationCap, value: '3.52', label: 'Current GPA', color: 'from-blue-500 to-blue-700' },
  { icon: FaTools, value: '10+', label: 'Technologies Used', color: 'from-blue-500 to-blue-700' },
]

export default function About() {
  return (
    <section id="about" className="relative py-0 bg-slate-50">
      <div className="section-container">
        <SectionTitle
          label="About Me"
          title="Who I Am"
          subtitle="A passionate software engineering undergraduate turning ideas into impactful digital experiences."
        />

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: Bio */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-col gap-5"
          >
            <motion.div variants={itemVariants} className="glass rounded-2xl p-7">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-blue-600 rounded-full" />
                My Story
              </h3>
              <div className="space-y-4 text-slate-600 leading-relaxed text-[15px]">
                <p>
                  I&apos;m a full-stack software engineer from Dehiwala, Colombo, Sri Lanka, building web and
                  mobile applications across the frontend, backend, and API layers. I started at{' '}
                  <span className="text-blue-700 font-semibold">Blue Matrix (Pvt) Ltd</span> as a
                  six-month intern, owning the admin dashboards for two real client products - a
                  library management system and a ticket booking platform - before being promoted
                  into a full-time{' '}
                  <span className="text-blue-700 font-semibold">Associate Software Engineer</span> role,
                  where I now design the .NET backend and build the Flutter frontend for Islander, an
                  all-in-one travel super-app for Sri Lanka.
                </p>
                <p>
                  Outside of work, I co-built{' '}
                  <span className="text-blue-700 font-semibold">HostelHive</span>, an open-source
                  automated hostel management system for University of Kelaniya hostels, where I owned
                  the Flutter student app and its RFID scanner integration end to end. On the research
                  side, I drive{' '}
                  <span className="text-blue-700 font-semibold">HippoCortex</span>, a continual learning
                  project in collaboration with WSO2 that pairs a Mamba (SSM) backbone with biologically
                  inspired memory replay and null-space gradient projection to overcome catastrophic
                  forgetting, validated through a reproducible benchmarking pipeline against published
                  baselines.
                </p>
                <p>
                  I combine strong engineering practice with a genuine research mindset, and I&apos;m
                  always looking for the next hard problem to ship.
                </p>
              </div>
            </motion.div>

            {/* Stat highlights */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3">
              {highlights.map(({ icon: Icon, value, label, color }) => (
                <div
                  key={label}
                  className="glass rounded-xl p-4 text-center group hover:border-blue-200 hover:shadow-md transition-all duration-300"
                >
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-200 shadow-sm`}>
                    <Icon className="text-white" size={16} />
                  </div>
                  <p className="text-2xl font-black text-slate-800">{value}</p>
                  <p className="text-slate-400 text-xs mt-0.5 leading-tight">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Contact info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-col gap-3"
          >
            <motion.p variants={itemVariants} className="text-slate-400 text-xs font-mono uppercase tracking-wider mb-1">
              Contact &amp; Info
            </motion.p>

            {infoCards.map(({ icon: Icon, label, value, href, color, bg, border }) => {
              const inner = (
                <motion.div
                  key={label}
                  variants={itemVariants}
                  className={`glass-hover rounded-xl p-4 flex items-center gap-4 group ${href ? 'cursor-pointer' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-lg ${bg} border ${border} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200 ${color}`}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-mono uppercase tracking-wide">{label}</p>
                    <p className="text-slate-700 text-sm font-medium mt-0.5">{value}</p>
                  </div>
                </motion.div>
              )
              return href ? (
                <a key={label} href={href} target={label === 'LinkedIn' ? '_blank' : undefined} rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <div key={label}>{inner}</div>
              )
            })}

          </motion.div>
        </div>
      </div>
    </section>
  )
}
