import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import SectionHeader from '../components/SectionHeader'
import { FiCode, FiServer, FiCloud, FiZap } from 'react-icons/fi'

const PILLARS = [
  {
    icon: FiCode,
    title: 'Full Stack Development',
    body: 'Building end-to-end web applications with React on the frontend and Node.js/Express on the backend. REST API design, MongoDB schema architecture, and seamless client-server integration.',
    color: 'indigo',
  },
  {
    icon: FiServer,
    title: 'DevOps Engineering',
    body: 'Designing and maintaining CI/CD pipelines with Jenkins and Docker. Automating build, test, and deployment workflows so every commit ships with confidence.',
    color: 'cyan',
  },
  {
    icon: FiCloud,
    title: 'Cloud Infrastructure',
    body: 'Provisioning and managing AWS infrastructure as code with Terraform. EC2, ECR, VPC, and security groups — from blank account to production in minutes.',
    color: 'purple',
  },
  {
    icon: FiZap,
    title: 'Problem Solving',
    body: '300+ DSA problems solved on LeetCode. Strong algorithmic foundations in C and C++ translate directly into writing efficient, scalable application logic.',
    color: 'yellow',
  },
]

const colorMap = {
  indigo: 'border-indigo-500/30 bg-indigo-500/5 text-indigo-400',
  cyan: 'border-cyan-500/30 bg-cyan-500/5 text-cyan-400',
  purple: 'border-purple-500/30 bg-purple-500/5 text-purple-400',
  yellow: 'border-yellow-500/30 bg-yellow-500/5 text-yellow-400',
}

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="section-padding bg-bg-secondary relative">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="section-container relative z-10">
        <SectionHeader
          label="// About"
          title="Building at the intersection of code and cloud"
          subtitle="CS student at Atria Institute of Technology (2022–2026) passionate about shipping systems that are fast, reliable, and maintainable."
        />

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 rounded-xl hover:border-border-active transition-all duration-300 group"
              >
                <div
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border mb-4 ${colorMap[pillar.color]}`}
                >
                  <Icon size={18} />
                </div>
                <h3 className="font-display font-semibold text-text-primary mb-2">
                  {pillar.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">{pillar.body}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Quick stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { n: '2', label: 'Internships' },
            { n: '3', label: 'Production Projects' },
            { n: '300+', label: 'DSA Problems' },
            { n: '7.6', label: 'CGPA' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-bg-card border border-border-subtle rounded-xl p-5 text-center"
            >
              <div className="font-display text-3xl font-bold text-gradient-cyan mb-1">
                {stat.n}
              </div>
              <div className="text-text-muted text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
