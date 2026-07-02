import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import SectionHeader from '../components/SectionHeader'
import { PROJECTS } from '../utils/data'
import { FiGithub, FiArrowUpRight, FiCheckCircle } from 'react-icons/fi'

const accentConfig = {
  cyan: {
    badge: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
    category: 'text-cyan-400',
    glow: 'hover:shadow-glow-cyan',
    highlight: 'bg-cyan-500/10 text-cyan-400',
    border: 'hover:border-cyan-500/30',
  },
  indigo: {
    badge: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400',
    category: 'text-indigo-400',
    glow: 'hover:shadow-glow-indigo',
    highlight: 'bg-indigo-500/10 text-indigo-400',
    border: 'hover:border-indigo-500/30',
  },
  mixed: {
    badge: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
    category: 'text-purple-400',
    glow: 'hover:shadow-glow-indigo',
    highlight: 'bg-purple-500/10 text-purple-400',
    border: 'hover:border-purple-500/30',
  },
}

function ProjectCard({ project, index }) {
  const [ref, inView] = useInView()
  const a = accentConfig[project.accent]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className={`glass-card rounded-xl p-6 flex flex-col transition-all duration-300 group ${a.glow} ${a.border}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <span
            className={`inline-block text-xs font-mono mb-2 px-2 py-0.5 rounded-full border ${a.badge}`}
          >
            {project.category}
          </span>
          <h3 className="font-display font-bold text-text-primary text-xl leading-snug">
            {project.title}
          </h3>
          <p className={`text-sm mt-0.5 ${a.category}`}>{project.tagline}</p>
        </div>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 ml-4 flex items-center justify-center w-9 h-9 rounded-lg bg-bg-elevated border border-border-subtle hover:border-border-active text-text-muted hover:text-text-primary transition-all duration-200 group-hover:scale-105"
        >
          <FiGithub size={16} />
        </a>
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed mb-5">
        {project.description}
      </p>

      {/* Highlights */}
      <div className="mb-5 space-y-2">
        {project.highlights.map((h) => (
          <div key={h} className="flex items-start gap-2.5">
            <FiCheckCircle size={13} className={`mt-0.5 shrink-0 ${a.category}`} />
            <span className="text-xs text-text-secondary">{h}</span>
          </div>
        ))}
      </div>

      {/* Stack badges */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.stack.map((tech) => (
          <span key={tech} className="tech-badge-cyan text-xs">{tech}</span>
        ))}
      </div>

      {/* Footer link */}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 pt-4 border-t border-border-subtle flex items-center justify-between text-xs text-text-muted hover:text-text-primary transition-colors group/link"
      >
        <span className="font-mono">View on GitHub</span>
        <FiArrowUpRight
          size={14}
          className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
        />
      </a>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-bg-secondary relative">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="section-container relative z-10">
        <SectionHeader
          label="// Projects"
          title="Things I've built"
          subtitle="Production-grade projects that span full-stack development, automated infrastructure, and secure deployment pipelines."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
