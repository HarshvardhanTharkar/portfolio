import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import SectionHeader from '../components/SectionHeader'
import { EXPERIENCES } from '../utils/data'
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi'

export default function Experience() {
  const [ref, inView] = useInView()

  return (
    <section id="experience" className="section-padding">
      <div className="section-container">
        <SectionHeader
          label="// Experience"
          title="Where I've worked"
          subtitle="Hands-on engineering across startup and enterprise environments."
        />

        <div ref={ref} className="relative max-w-3xl">
          {/* Vertical timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border-subtle hidden sm:block" />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative sm:pl-16"
              >
               

                <div className="glass-card p-6 rounded-xl hover:border-border-active transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display font-semibold text-text-primary text-lg">
                          {exp.role}
                        </h3>
          
                      </div>
                      <p className="font-display font-medium text-cyan-400">{exp.company}</p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-1 shrink-0">
                      <div className="flex items-center gap-1.5 text-xs text-text-muted">
                        <FiCalendar size={11} />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-text-muted">
                        <FiMapPin size={11} />
                        {exp.type}
                      </div>
                    </div>
                  </div>

                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tech-badge">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Education node */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="relative sm:pl-16"
            >
              <div className="hidden sm:flex absolute left-0 top-6 items-center justify-center w-10 h-10 rounded-full bg-bg-elevated border border-border-subtle">
                <span className="text-xs font-bold text-text-muted">B.E</span>
              </div>
              <div className="glass-card p-6 rounded-xl">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="font-display font-semibold text-text-primary">
                      B.E. Computer Science & Design
                    </h3>
                    <p className="text-text-secondary text-sm mt-0.5">
                      Atria Institute of Technology, Bengaluru
                    </p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1 shrink-0">
                    <span className="text-xs text-text-muted">2022 – 2026</span>
                    <span className="text-xs font-mono text-indigo-400">CGPA: 7.6 / 10</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
