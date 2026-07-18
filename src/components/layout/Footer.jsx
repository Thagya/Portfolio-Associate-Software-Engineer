import { FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa'
import { personal } from '../../data/portfolioData'

export default function Footer() {
  const socials = [
    { icon: FaGithub, href: personal.github, label: 'GitHub' },
    { icon: FaLinkedinIn, href: personal.linkedin, label: 'LinkedIn' },
    { icon: FaEnvelope, href: `mailto:${personal.email}`, label: 'Email' },
  ]

  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        <p className="text-slate-400 text-xs">© {new Date().getFullYear()} {personal.name}</p>
      </div>
    </footer>
  )
}
