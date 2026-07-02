import { useState, useEffect } from 'react'
import { NAV_LINKS } from '../utils/data'
import { HiMenu, HiX } from 'react-icons/hi'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    setActive(href)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg-primary/90 backdrop-blur-xl border-b border-border-subtle'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-container flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#"
          className="font-display font-bold text-lg text-text-primary hover:text-cyan-500 transition-colors"
        >
          <span className="text-cyan-500">&lt;</span>
          HT
          <span className="text-cyan-500"> /&gt;</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => handleNav(link.href)}
                className={`px-3 py-1.5 text-sm rounded-md transition-all duration-200 ${
                  active === link.href
                    ? 'text-text-primary bg-border-subtle'
                    : 'text-text-secondary hover:text-text-primary hover:bg-border-subtle'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/harshvardhantharkar"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-xs py-2 px-4"
          >
            GitHub
          </a>
          <a
            href="mailto:harshvardhantharkar576@gmail.com"
            className="btn-primary text-xs py-2 px-4"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <HiX size={20} /> : <HiMenu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-bg-secondary border-b border-border-subtle overflow-hidden"
          >
            <div className="section-container py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNav(link.href)}
                  className="px-3 py-2.5 text-sm text-text-secondary hover:text-text-primary hover:bg-border-subtle rounded-md transition-all"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex gap-2 mt-3 pt-3 border-t border-border-subtle">
                <a
                  href="https://github.com/harshvardhantharkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-xs flex-1 justify-center"
                >
                  GitHub
                </a>
                <a
                  href="mailto:harshvardhantharkar576@gmail.com"
                  className="btn-primary text-xs flex-1 justify-center"
                >
                  Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
