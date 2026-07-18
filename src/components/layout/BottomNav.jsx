import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaUser, FaBriefcase, FaFolderOpen, FaTools, FaEnvelope } from 'react-icons/fa'

const mobileNav = [
  { label: 'About', href: '#about', icon: FaUser },
  { label: 'Experience', href: '#experience', icon: FaBriefcase },
  { label: 'Projects', href: '#projects', icon: FaFolderOpen },
  { label: 'Skills', href: '#skills', icon: FaTools },
  { label: 'Contact', href: '#contact', icon: FaEnvelope },
]

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - 72
  window.scrollTo({ top: y, behavior: 'smooth' })
}

export default function BottomNav() {
  const [active, setActive] = useState('')
  const clickedRef = useRef(false)

  useEffect(() => {
    const sectionIds = mobileNav.map((l) => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        if (clickedRef.current) return
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    )
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleTap = (e, href) => {
    e.preventDefault()
    setActive(href)
    clickedRef.current = true
    setTimeout(() => { clickedRef.current = false }, 1200)
    scrollToSection(href.slice(1))
  }

  return (
    <motion.nav
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 0.5 }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg">
        <div className="flex items-center justify-around px-2 h-16">
          {mobileNav.map(({ label, href, icon: Icon }) => {
            const isActive = active === href
            return (
              <a
                key={href}
                href={href}
                onClick={(e) => handleTap(e, href)}
                className="flex flex-col items-center justify-center gap-1 flex-1 h-full py-2"
              >
                <div className={`w-8 h-8 flex items-center justify-center rounded-xl transition-all duration-200 ${
                  isActive ? 'bg-blue-600 shadow-md shadow-blue-200' : ''
                }`}>
                  <Icon size={15} className={isActive ? 'text-white' : 'text-slate-400'} />
                </div>
                <span className={`text-[10px] font-medium leading-none transition-colors ${
                  isActive ? 'text-blue-600' : 'text-slate-400'
                }`}>
                  {label}
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </motion.nav>
  )
}
