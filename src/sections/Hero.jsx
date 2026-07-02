import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi'
import { SiDocker, SiJenkins, SiTerraform, SiMongodb, SiReact, SiNodedotjs, SiLinux } from 'react-icons/si'
import AwsIcon from '../components/AwsIcon'

const TECH_BADGES = [
  { label: 'React.js', Icon: SiReact },
  { label: 'Node.js', Icon: SiNodedotjs },
  { label: 'MongoDB', Icon: SiMongodb },
  { label: 'Docker', Icon: SiDocker },
  { label: 'Jenkins', Icon: SiJenkins },
  { label: 'AWS EC2', Icon: null, isAws: true },
  { label: 'Terraform', Icon: SiTerraform },
  { label: 'Linux', Icon: SiLinux },
  { label: 'CI/CD', Icon: null },
  { label: 'Express.js', Icon: null },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />

      {/* Ambient glow orbs */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #00D4FF 0%, transparent 70%)' }}
      />

      <div className="section-container relative z-10 py-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          {/* Status badge */}
          <motion.div variants={item} className="mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono bg-bg-elevated border border-border-active text-text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
              Available for internships & full-time roles
            </span>
          </motion.div>

          {/* Name & title */}
          <motion.div variants={item} className="mb-6">
            <p className="font-mono text-sm text-cyan-500 mb-3 tracking-wider">Hi, I'm</p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-text-primary mb-4">
              Harshvardhan
              <br />
              <span className="text-gradient-cyan">Tharkar</span>
            </h1>
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <span className="font-display text-xl sm:text-2xl font-medium text-text-secondary">
                Full Stack Engineer
              </span>
              <span className="text-text-muted">·</span>
              <span className="font-display text-xl sm:text-2xl font-medium text-text-secondary">
                DevOps Engineer
              </span>
              <span className="text-text-muted">·</span>
              <span className="font-display text-xl sm:text-2xl font-medium text-cyan-500">
                Cloud Enthusiast
              </span>
            </div>
          </motion.div>

          {/* Value proposition */}
          <motion.p
            variants={item}
            className="text-text-secondary text-lg max-w-2xl leading-relaxed mb-8"
          >
            Building production-ready web applications and automating cloud infrastructure.
            MERN stack developer with hands-on DevOps experience across{' '}
            <span className="text-text-primary font-medium">Docker</span>,{' '}
            <span className="text-text-primary font-medium">Jenkins</span>,{' '}
            <span className="text-text-primary font-medium">Terraform</span>, and{' '}
            <span className="text-text-primary font-medium">AWS</span>.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={item} className="flex flex-wrap items-center gap-3 mb-12">
            <a
              href="https://github.com/harshvardhantharkar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <FiGithub size={15} />
              View GitHub
            </a>
            <a href="https://www.linkedin.com/in/harshvardhan-tharkar-6a75aa2b1/" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FiLinkedin size={15} />
              LinkedIn
            </a>
           <a
  href="https://drive.google.com/file/d/1MSfP6ozN72PGPaLQC4Vz_koPFwuuWrGe/view?usp=drive_link"
  target="_blank"
  rel="noopener noreferrer"
  className="btn-ghost"
>
  <FiDownload size={15} />
  Resume
</a>
            <a href="mailto:harshvardhantharkar576@gmail.com" className="btn-ghost">
              <FiMail size={15} />
              Email Me
            </a>
          </motion.div>

          {/* Tech badges */}
          <motion.div variants={item}>
            <p className="font-mono text-xs text-text-muted mb-3 tracking-wider uppercase">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {TECH_BADGES.map(({ label, Icon, isAws }) => (
                <span key={label} className="tech-badge">
                  {isAws ? (
                    <AwsIcon size={11} color="#22D3EE" />
                  ) : Icon ? (
                    <Icon size={11} />
                  ) : null}
                  {label}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Floating terminal card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-80"
          style={{ animation: 'float 6s ease-in-out infinite', animationDelay: '1s' }}
        >
          <div className="glass-card rounded-xl overflow-hidden shadow-card border border-border-active">
            <div className="flex items-center gap-1.5 px-4 py-3 bg-bg-elevated border-b border-border-subtle">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-3 text-xs font-mono text-text-muted">pipeline.yml</span>
            </div>
            <div className="p-4 font-mono text-xs space-y-1.5">
              <div><span className="text-indigo-400">stages:</span></div>
              <div className="ml-2"><span className="text-text-muted">- </span><span className="text-cyan-400">build</span></div>
              <div className="ml-2"><span className="text-text-muted">- </span><span className="text-cyan-400">test</span></div>
              <div className="ml-2"><span className="text-text-muted">- </span><span className="text-cyan-400">sonar-scan</span></div>
              <div className="ml-2"><span className="text-text-muted">- </span><span className="text-cyan-400">docker-build</span></div>
              <div className="ml-2"><span className="text-text-muted">- </span><span className="text-cyan-400">push-to-ecr</span></div>
              <div className="ml-2"><span className="text-text-muted">- </span><span className="text-cyan-400">deploy-ec2</span></div>
              <div className="mt-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400">Pipeline passed</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono text-text-muted tracking-widest">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-text-muted to-transparent" />
      </motion.div>
    </section>
  )
}
