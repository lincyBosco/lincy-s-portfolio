import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { SiPython, SiMysql, SiReact, SiTailwindcss, SiFastapi, SiDocker, SiKubernetes, SiGithub, SiVercel, SiJavascript } from 'react-icons/si'

const SKILL_GROUPS = [
  {
    category: 'Data & Analysis',
    color: '#7c6af7',
    skills: [
      { name: 'Python (Pandas/NumPy)', pct: 88, icon: <SiPython /> },
      { name: 'SQL / MySQL',           pct: 82, icon: <SiMysql /> },
      { name: 'Excel',                 pct: 85, icon: <SiJavascript /> },
      { name: 'Power BI',              pct: 78, icon: <SiMysql /> },
      { name: 'Tableau',               pct: 55, icon: <SiDocker /> },
    ]
  },
  {
    category: 'Web Development',
    color: '#f472b6',
    skills: [
      { name: 'React.js',         pct: 82, icon: <SiReact /> },
      { name: 'JavaScript',       pct: 78, icon: <SiJavascript /> },
      { name: 'FastAPI',          pct: 80, icon: <SiFastapi /> },
      { name: 'Tailwind CSS',     pct: 85, icon: <SiTailwindcss /> },
    ]
  },
  {
    category: 'DevOps & Cloud',
    color: '#22d3ee',
    skills: [
      { name: 'Docker',       pct: 75, icon: <SiDocker /> },
      { name: 'Kubernetes',   pct: 65, icon: <SiKubernetes /> },
      { name: 'GitHub',       pct: 88, icon: <SiGithub /> },
      { name: 'Vercel/Render',pct: 80, icon: <SiVercel /> },
    ]
  }
]

function SkillBar({ name, pct, color, icon, inView }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <span style={{ color }}>{icon}</span>
          <span className="font-body">{name}</span>
        </div>
        <span className="font-mono text-xs text-gray-500">{pct}%</span>
      </div>
      <div className="progress-bar">
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
          initial={{ width: 0 }}
          animate={{ width: inView ? `${pct}%` : 0 }}
          transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-96 h-96 bg-rose opacity-[0.05] -bottom-20 -left-20" style={{position:'absolute'}} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center gap-4 mb-20"
        >
          <span className="section-tag">Technical Skills</span>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">
            My <span className="gradient-text">toolkit</span>
          </h2>
          <p className="font-body text-gray-400 max-w-lg text-lg">
            A curated set of skills built through real projects and hands-on experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {SKILL_GROUPS.map(({ category, color, skills }, gi) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: gi * 0.12 }}
              className="glass rounded-2xl p-6 flex flex-col gap-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-1 h-6 rounded-full" style={{ background: color }} />
                <h3 className="font-display font-semibold text-white">{category}</h3>
              </div>
              <div className="flex flex-col gap-5">
                {skills.map(s => (
                  <SkillBar key={s.name} {...s} color={color} inView={inView} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech pill cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {['WebSocket', 'REST APIs', 'Docker Compose', 'Matplotlib', 'Scikit-learn', 'AWS re/Start', 'Nginx', 'Render'].map(tag => (
            <span key={tag} className="section-tag">{tag}</span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
