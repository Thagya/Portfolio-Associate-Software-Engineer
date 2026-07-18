import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn, FaEnvelope, FaPhone, FaChevronDown, FaDownload } from 'react-icons/fa'
import { personal } from '../../data/portfolioData'

const roles = [
  'Associate Software Engineer',
  'Full-Stack Developer',
  'React & TypeScript Developer',
  'Flutter & .NET Developer',
]

function TypeWriter({ words }) {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index]
    let timeout
    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, index, words])

  return (
    <span className="gradient-text">
      {displayed}
      <span className="animate-pulse text-blue-500">|</span>
    </span>
  )
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  const socials = [
    { icon: FaGithub, href: personal.github, label: 'GitHub' },
    { icon: FaLinkedinIn, href: personal.linkedin, label: 'LinkedIn' },
    { icon: FaEnvelope, href: `mailto:${personal.email}`, label: 'Email' },
    { icon: FaPhone, href: `tel:${personal.phone}`, label: 'Phone' },
  ]

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Soft background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="orb w-72 h-72 md:w-[480px] md:h-[480px] bg-blue-400 -top-20 -left-20 md:-top-32 md:-left-32"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="orb w-60 h-60 md:w-96 md:h-96 bg-blue-300 -bottom-16 -right-16 md:-bottom-24 md:-right-24"
        />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,0,0,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.4) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="section-container relative z-10 pt-20 md:pt-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* Profile image — first on mobile, right on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="flex justify-center order-first lg:order-last"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-3 md:-inset-4 rounded-full border border-dashed border-blue-300/40"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-6 md:-inset-8 rounded-full border border-dashed border-blue-200/25 hidden sm:block"
              />
              <div className="absolute -inset-1 rounded-full bg-blue-400 opacity-15 blur-2xl" />

              <div className="relative w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl shadow-blue-100/60 bg-white">
                <img
                  src="/images/profile.jpg"
                  alt="Thagya Kavindi"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </motion.div>

          {/* Text content — second on mobile, left on desktop */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-5 lg:gap-6 items-center lg:items-start text-center lg:text-left order-last lg:order-first"
          >
            <motion.div variants={itemVariants}>
              <p className="text-slate-500 font-mono text-sm mb-2">Hi there, I&apos;m</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none text-slate-900">
                Thagya
                <br />
                <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-500">Kavindi</span>
              </h1>
            </motion.div>

            <motion.div variants={itemVariants} className="text-lg sm:text-xl md:text-2xl font-semibold min-h-[2rem]">
              <TypeWriter words={roles} />
            </motion.div>

            <motion.p variants={itemVariants} className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-lg">
              {personal.summary}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a href="#contact" className="btn-primary justify-center sm:justify-start">
                <FaEnvelope size={13} />
                <span>Get In Touch</span>
              </a>
              <a href={personal.cv} download="Thagya_Kavindi_CV.pdf" className="btn-outline justify-center sm:justify-start">
                <FaDownload size={13} />
                Download CV
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-3 pt-1 justify-center lg:justify-start">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={label !== 'Email' && label !== 'Phone' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200 shadow-sm group"
                >
                  <Icon size={16} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </motion.div>
          </motion.div>

        </div>

        {/* Scroll indicator — hidden on mobile */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 group cursor-pointer hidden md:flex"
        >
          <span className="text-slate-400 text-xs font-mono group-hover:text-blue-600 transition-colors">scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <FaChevronDown size={14} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
          </motion.div>
        </motion.a>
      </div>
    </section>
  )
}
