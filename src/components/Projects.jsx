import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiGithub, FiExternalLink, FiZap } from 'react-icons/fi'
import { SiReact, SiFastapi, SiDocker, SiKubernetes, SiPython, SiMysql } from 'react-icons/si'

const PROJECTS = [
  {
    title: 'Kubernetes Log Monitoring Dashboard',
    status: 'Live',
    statusColor: '#22d3ee',
    description:
      'Full-stack real-time log monitoring dashboard for Kubernetes clusters. Features live log streaming via WebSocket with auto-scroll, search/filter, namespace/pod management, and color-coded status badges. Automatic mock mode fallback when no cluster is available.',
    tags: ['React.js', 'FastAPI', 'WebSocket', 'Docker', 'Kubernetes', 'Python', 'Nginx'],
    icons: [<SiReact className="text-cyan-400" />, <SiFastapi className="text-green-400" />, <SiDocker className="text-blue-400" />, <SiKubernetes className="text-blue-600" />],
    github: 'https://github.com/lincyBosco/k8s-log-monitor',
    live: 'https://k8s-log-monitor.vercel.app',
    gradient: 'from-cyan-500/10 to-blue-500/10',
    accent: '#22d3ee',
    featured: true,
  },
  {
    title: 'Mini DevOps Deployment Panel',
    status: 'In Progress',
    statusColor: '#fbbf24',
    description:
      'Web-based DevOps dashboard to deploy, monitor, and manage applications with real-time build log streaming. Includes deployment triggering, version rollback, environment variable management, and health monitoring  all via a clean UI with WebSocket logs.',
    tags: ['React.js', 'Tailwind CSS', 'FastAPI', 'Python', 'WebSocket', 'Docker'],
    icons: [<SiReact className="text-cyan-400" />, <SiFastapi className="text-green-400" />, <SiDocker className="text-blue-400" />],
    github: '#',
    live: 'https://mini-devops-panel.vercel.app',
    gradient: 'from-amber-500/10 to-orange-500/10',
    accent: '#fbbf24',
    featured: false,
  },
  {
    title: 'Beauty Parlour Data System  Golden Hour Glow',
    status: 'Completed',
    statusColor: '#4ade80',
    description:
      'Collected and analyzed customer, appointment, and product data for a beauty parlour. Built Power BI dashboards to track appointments, sales trends, and customer feedback. Delivered insights that improved customer engagement and appointment management efficiency.',
    tags: ['Python', 'Pandas', 'Matplotlib', 'MySQL', 'Excel', 'Power BI'],
    icons: [<SiPython className="text-yellow-400" />, <SiMysql className="text-orange-300" />, <SiMysql className="text-yellow-400" />],
    github: '#',
    live: null,
    gradient: 'from-pink-500/10 to-rose-500/10',
    accent: '#f472b6',
    featured: false,
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-96 h-96 bg-cyan opacity-[0.04] top-0 right-0" style={{position:'absolute'}} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center gap-4 mb-20"
        >
          <span className="section-tag">Projects</span>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">
            Things I've <span className="gradient-text">built</span>
          </h2>
          <p className="font-body text-gray-400 max-w-lg text-lg">
            Real-world projects spanning data analytics, full-stack web apps, and DevOps tooling.
          </p>
        </motion.div>

        <div className="flex flex-col gap-6">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              whileHover={{ y: -4 }}
              className={`relative glass glass-hover rounded-2xl overflow-hidden ${p.featured ? 'ring-1 ring-cyan-500/20' : ''}`}
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} pointer-events-none`} />

              <div className="relative p-7 md:p-9 grid md:grid-cols-3 gap-6 items-start">
                {/* Left: title + desc */}
                <div className="md:col-span-2 flex flex-col gap-4">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-display font-bold text-xl text-white">{p.title}</h3>
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs"
                      style={{ background: `${p.statusColor}15`, color: p.statusColor, border: `1px solid ${p.statusColor}30` }}>
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: p.statusColor }} />
                      {p.status}
                    </span>
                    {p.featured && (
                      <span className="flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-xs bg-accent/10 text-accent-light border border-accent/20">
                        <FiZap size={10} /> Featured
                      </span>
                    )}
                  </div>
                  <p className="font-body text-gray-400 text-sm leading-relaxed">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-lg font-mono text-xs text-gray-400"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: icons + links */}
                <div className="flex flex-col gap-5 items-start md:items-end">
                  <div className="flex gap-3 text-2xl">
                    {p.icons.map((ic, idx) => (
                      <motion.span key={idx} whileHover={{ scale: 1.2, y: -2 }}>{ic}</motion.span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {p.github !== '#' && (
                      <motion.a
                        href={p.github} target="_blank" rel="noreferrer"
                        whileHover={{ scale: 1.05 }}
                        className="btn-outline flex items-center gap-2 !px-4 !py-2 text-xs"
                      >
                        <FiGithub size={14} /> GitHub
                      </motion.a>
                    )}
                    {p.live && (
                      <motion.a
                        href={p.live} target="_blank" rel="noreferrer"
                        whileHover={{ scale: 1.05 }}
                        className="btn-primary flex items-center gap-2 !px-4 !py-2 text-xs"
                      >
                        <FiExternalLink size={14} /> Live Demo
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
