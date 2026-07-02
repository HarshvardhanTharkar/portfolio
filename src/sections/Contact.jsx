import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiArrowUpRight } from 'react-icons/fi'
import { NAV_LINKS } from '../utils/data'

const SOCIALS = [
  {
    icon: FiGithub,
    label: 'GitHub',
    value: 'github.com/harshvardhantharkar',
    href: 'https://github.com/harshvardhantharkar',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/harshvardhan',
    href: 'https://linkedin.com',
  },
  {
    icon: FiMail,
    label: 'Email',
    value: 'harshvardhantharkar576@gmail.com',
    href: 'mailto:harshvardhantharkar576@gmail.com',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+91-7795286350',
    href: 'tel:+917795286350',
  },
]

export default function Contact() {
  const [ref, inView] = useInView()

  return (
    <section id="contact" className="section-padding bg-bg-secondary relative overflow-hidden">
      {/* Glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #00D4FF 0%, transparent 70%)' }}
      />

      <div className="section-container relative z-10">
        {/* Main CTA */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mx-auto block">// Contact</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-4 leading-tight">
            Let's build something
            <br />
            <span className="text-gradient-cyan">together</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto mb-8">
            Open to internships, full-time roles, and interesting side projects. If you're
            looking for a developer who ships clean code and automated infrastructure, let's talk.
          </p>
          <a
            href="mailto:harshvardhantharkar576@gmail.com"
            className="btn-primary text-base px-8 py-3 inline-flex items-center gap-2"
          >
            <FiMail size={17} />
            Send me an email
          </a>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {SOCIALS.map((s) => {
            const Icon = s.icon
            return (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="glass-card rounded-xl p-5 flex flex-col gap-3 hover:border-border-active transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-bg-elevated border border-border-subtle flex items-center justify-center group-hover:border-indigo-500/30 transition-colors">
                    <Icon size={16} className="text-text-secondary group-hover:text-indigo-400 transition-colors" />
                  </div>
                  <FiArrowUpRight
                    size={14}
                    className="text-text-muted group-hover:text-text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
                <div>
                  <div className="text-xs text-text-muted mb-0.5 font-mono">{s.label}</div>
                  <div className="text-text-secondary text-sm truncate group-hover:text-text-primary transition-colors">
                    {s.value}
                  </div>
                </div>
              </a>
            )
          })}
        </motion.div>

        {/* Footer */}
        <div className="border-t border-border-subtle pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-display font-bold text-text-primary">
            <span className="text-cyan-500">&lt;</span>
            HT
            <span className="text-cyan-500"> /&gt;</span>
          </div>

          <nav className="flex flex-wrap items-center gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-text-muted hover:text-text-secondary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-text-muted font-mono">
            © 2025 Harshvardhan Tharkar
          </p>
        </div>
      </div>
    </section>
  )
}
