import { useInView } from '../hooks/useInView'

export default function SectionHeader({ label, title, subtitle, align = 'left' }) {
  const [ref, inView] = useInView()

  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div
      ref={ref}
      className={`flex flex-col ${alignClass} mb-12 md:mb-16 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <span className="section-label">{label}</span>
      <h2 className="section-title">{title}</h2>
      {subtitle && (
        <p className={`section-subtitle ${align === 'center' ? 'mx-auto' : ''}`}>{subtitle}</p>
      )}
    </div>
  )
}
