import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import SectionHeader from '../components/SectionHeader'
import { SKILL_GROUPS } from '../utils/data'
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiDocker,
  SiJenkins,
  SiTerraform,
  SiLinux,
  SiGit,
  SiGithub,
  SiJavascript,
  SiHtml5,
  SiPostman,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";
import { TbBrandCpp } from 'react-icons/tb'
import { BiCodeAlt } from 'react-icons/bi'
import AwsIcon from '../components/AwsIcon'

// Only safe, confirmed react-icons/si exports
const ICON_MAP = {
  'React.js': { Icon: SiReact },
  'JavaScript': { Icon: SiJavascript },
  'HTML5': { Icon: SiHtml5 },
 'CSS3': { Icon: FaCss3Alt },
  'Node.js': { Icon: SiNodedotjs },
  'Express.js': { Icon: SiExpress },
  'MongoDB': { Icon: SiMongodb },
  'Mongoose ODM': { Icon: SiMongodb },
  'Docker': { Icon: SiDocker },
  'Jenkins': { Icon: SiJenkins },
  'Terraform': { Icon: SiTerraform },
  'AWS EC2': { isAws: true },
  'Amazon ECR': { isAws: true },
  'AWS VPC': { isAws: true },
  'Linux': { Icon: SiLinux },
  'Git': { Icon: SiGit },
  'GitHub': { Icon: SiGithub },
  'Postman': { Icon: SiPostman },
  'C++': { Icon: TbBrandCpp },
  'C': { Icon: BiCodeAlt },
}

const colorVariants = {
  indigo: 'border-indigo-500/20 bg-indigo-500/5',
  cyan: 'border-cyan-500/20 bg-cyan-500/5',
  purple: 'border-purple-500/20 bg-purple-500/5',
  orange: 'border-orange-500/20 bg-orange-500/5',
  yellow: 'border-yellow-500/20 bg-yellow-500/5',
  green: 'border-green-500/20 bg-green-500/5',
}

const labelColors = {
  indigo: 'text-indigo-400',
  cyan: 'text-cyan-400',
  purple: 'text-purple-400',
  orange: 'text-orange-400',
  yellow: 'text-yellow-400',
  green: 'text-green-400',
}

const dotColors = {
  indigo: 'bg-indigo-500',
  cyan: 'bg-cyan-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
  yellow: 'bg-yellow-500',
  green: 'bg-green-500',
}

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section id="skills" className="section-padding bg-bg-secondary relative">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="section-container relative z-10">
        <SectionHeader
          label="// Skills"
          title="Tools of the trade"
          subtitle="Technologies I use day-to-day to build, ship, and scale."
        />

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILL_GROUPS.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              className={`glass-card rounded-xl p-5 border ${colorVariants[group.color]}`}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className={`w-2 h-2 rounded-full ${dotColors[group.color]}`} />
                <h3 className={`font-display font-semibold text-sm ${labelColors[group.color]}`}>
                  {group.label}
                </h3>
              </div>
              <div className="space-y-2">
                {group.skills.map((skill) => {
                  const entry = ICON_MAP[skill]
                  return (
                    <div
                      key={skill}
                      className="flex items-center gap-2.5 py-1.5 px-3 rounded-lg bg-bg-primary/40 border border-border-subtle hover:border-border-active transition-all duration-200"
                    >
                      {entry?.isAws ? (
                        <AwsIcon size={13} color="#FF9900" />
                      ) : entry?.Icon ? (
                        <entry.Icon size={13} className={labelColors[group.color]} />
                      ) : (
                        <span className={`w-1 h-1 rounded-full ${dotColors[group.color]}`} />
                      )}
                      <span className="text-text-secondary text-sm">{skill}</span>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
