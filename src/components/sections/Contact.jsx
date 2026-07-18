import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedinIn, FaGithub, FaArrowRight, FaPaperPlane } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import { personal } from '../../data/portfolioData'

const contactLinks = [
  { icon: FaEnvelope, label: 'Email', value: personal.email, href: `mailto:${personal.email}`, color: 'from-blue-500 to-blue-700', description: 'Best way to reach me' },
  { icon: FaPhone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}`, color: 'from-blue-500 to-blue-700', description: 'Available during business hours' },
  { icon: FaLinkedinIn, label: 'LinkedIn', value: 'linkedin.com/Thagya', href: personal.linkedin, color: 'from-blue-500 to-blue-700', description: "Let's connect professionally" },
  { icon: FaGithub, label: 'GitHub', value: 'github.com/Thagya', href: personal.github, color: 'from-blue-500 to-blue-700', description: 'Check out my code' },
  { icon: FaMapMarkerAlt, label: 'Location', value: personal.location, href: null, color: 'from-blue-500 to-blue-700', description: 'Open to remote & hybrid' },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Contact() {
  return (
    <section id="contact" className="bg-white">
      <div className="section-container">
        <SectionTitle
          label="Contact"
          title="Let's Work Together"
          subtitle="I'm actively looking for Associate Software Engineer opportunities. Reach out and let's talk."
        />

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5"
          >
            <div className="glass rounded-2xl p-7">
              <h3 className="text-2xl font-bold text-slate-800 mb-3">
                Ready to build something{' '}
                <span className="gradient-text">great together?</span>
              </h3>
              <p className="text-slate-600 leading-relaxed mb-6 text-sm">
                Whether you have a role in mind, a project to discuss, or just want to say hi
                my inbox is always open. I respond to all messages within 24 hours.
              </p>
              <a href={`mailto:${personal.email}`} className="btn-primary inline-flex w-fit">
                <FaPaperPlane size={13} />
                <span>Send Me an Email</span>
                <FaArrowRight size={12} />
              </a>
            </div>

          </motion.div>

          {/* Right: Contact cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-col gap-2.5"
          >
            {contactLinks.map(({ icon: Icon, label, value, href, color, description }) => {
              const inner = (
                <motion.div
                  key={label}
                  variants={itemVariants}
                  className={`glass-hover rounded-xl p-4 flex items-center gap-4 ${href ? 'cursor-pointer' : ''} group`}
                >
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-200`}>
                    <Icon size={16} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400 font-mono uppercase tracking-wide">{label}</p>
                    <p className="text-slate-800 text-sm font-medium mt-0.5 truncate">{value}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{description}</p>
                  </div>
                  {href && (
                    <FaArrowRight
                      size={13}
                      className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-200 flex-shrink-0"
                    />
                  )}
                </motion.div>
              )
              return href ? (
                <a key={label} href={href} target={label === 'LinkedIn' || label === 'GitHub' ? '_blank' : undefined} rel="noopener noreferrer">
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
