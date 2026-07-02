import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import SectionHeader from '../components/SectionHeader'
import { ACHIEVEMENTS } from '../utils/data'
import { FiCode, FiAward, FiBriefcase, FiBookOpen } from 'react-icons/fi'

const ICON_MAP = {
  code: FiCode,
  award: FiAward,
  briefcase: FiBriefcase,
  graduation: FiBookOpen,
}

const LEADERSHIP = [
  {
    role: 'Chairperson',
    org: 'IEEE SIGHT Atria Affinity Group',
    period: '2023 – 2024',
    location: 'Bengaluru',
    desc: 'Led the SIGHT chapter, coordinating technical events and community outreach programs for engineering students across the institute.',
  },
  {
    role: 'Executive Member',
    org: 'IEEE SIGHT Atria Affinity Group',
    period: '2022 – 2023',
    location: 'Bengaluru',
    desc: 'Contributed to organizing workshops and hackathons, building the foundational member experience before rising to Chairperson.',
  },
]

export default function Achievements() {
  const [ref, inView] = useInView()
  const [leaderRef, leaderInView] = useInView()

  return (
    <section id="achievements" className="section-padding">
      <div className="section-container">
        <SectionHeader
          label="// Achievements"
          title="Beyond the code"
          subtitle="Recognitions, milestones, and leadership that define the engineer behind the keyboard."
        />

        {/* Stats cards */}
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {ACHIEVEMENTS.map((item, i) => {
            const Icon = ICON_MAP[item.icon]
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="glass-card rounded-xl p-5 text-center hover:border-border-active transition-all duration-300 group"
              >
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-indigo-500/10 border border-indigo-500/20 group-hover:bg-indigo-500/15 transition-colors">
                    <Icon size={18} className="text-indigo-400" />
                  </div>
                </div>
                <div className="font-display text-3xl font-bold text-gradient-cyan mb-1">
                  {item.metric}
                </div>
                <div className="text-text-primary text-sm font-medium mb-0.5">{item.label}</div>
                <div className="text-text-muted text-xs">{item.sub}</div>
              </motion.div>
            )
          })}
        </div>

        {/* Leadership */}
        <div ref={leaderRef}>
          <h3 className="font-display font-semibold text-text-primary text-lg mb-5">
            Leadership
          </h3>
          <div className="space-y-4">
            {LEADERSHIP.map((item, i) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: -20 }}
                animate={leaderInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.15 }}
                className="glass-card rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="font-display font-semibold text-text-primary">{item.role}</h4>
                    <span className="text-xs font-mono text-cyan-400">{item.org}</span>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                </div>
                <div className="flex sm:flex-col sm:items-end gap-2 shrink-0 text-xs text-text-muted">
                  <span>{item.period}</span>
                  <span>{item.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
