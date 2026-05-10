import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'

const SOCIALS = [
  { icon: <FiGithub size={18} />, href: 'https://github.com/lincyBosco', label: 'GitHub' },
  { icon: <FiLinkedin size={18} />, href: 'https://linkedin.com/in/lincyd08', label: 'LinkedIn' },
  { icon: <FiMail size={18} />, href: 'mailto:lincylincy936@gmail.com', label: 'Email' },
]

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 pt-16 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #7c6af7, #f472b6)' }}>
                <span className="font-display font-bold text-white text-sm">L</span>
              </div>
              <span className="font-display font-bold text-white text-lg">Lincy<span className="text-accent">.</span></span>
            </div>
            <p className="font-body text-gray-500 text-sm leading-relaxed max-w-xs">
              Data Analyst & Full-Stack Developer based in Chennai, India.
              Building things with data and code.
            </p>
            <div className="flex gap-3">
              {SOCIALS.map(({ icon, href, label }) => (
                <motion.a
                  key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  whileHover={{ y: -3, color: '#a89df9' }}
                  className="w-9 h-9 rounded-xl glass flex items-center justify-center text-gray-500 hover:text-accent-light transition-colors"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="flex flex-col gap-3">
            <h4 className="font-display font-semibold text-white text-sm">Navigation</h4>
            {NAV.map(({ label, href }) => (
              <a key={label} href={href}
                className="font-body text-sm text-gray-500 hover:text-accent-light transition-colors w-fit">
                {label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-white text-sm">Let's Connect</h4>
            <p className="font-body text-gray-500 text-sm">
              Whether it's a job opportunity, a project idea, or just a hello  I'd love to hear from you.
            </p>
            <a href="mailto:lincylincy936@gmail.com" className="btn-primary text-white self-start text-sm">
              Say Hello 
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/5 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-gray-600">
             {year} Lincy D. All rights reserved.
          </p>
          <p className="font-mono text-xs text-gray-600 flex items-center gap-1.5">
            Built with <FiHeart size={11} className="text-rose" /> React + Vite + Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}
