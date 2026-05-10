import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { HiAcademicCap, HiBadgeCheck } from 'react-icons/hi'
import { SiScala } from 'react-icons/si'
import { FiAward } from 'react-icons/fi'

const EDUCATION = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Don Bosco College (Co-ed)',
    period: 'July 2022  May 2025',
    type: 'Degree',
    accent: '#7c6af7',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Carmel Higher Secondary School',
    period: 'June 2021  April 2022',
    type: 'Class XII',
    accent: '#f472b6',
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Carmel Higher Secondary School',
    period: 'June 2020  April 2021',
    type: 'Class X',
    accent: '#22d3ee',
  },
]

const CERTS = [
  {
    title: 'Python for Data Analysis',
    issuer: 'Scalar',
    icon: <FiAward className="text-yellow-400" size={20} />,
    color: '#fbbf24',
  },
  {
    title: 'AWS re/Start',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Sep 2025',
    icon: <span className="text-orange-400 font-bold text-lg">AWS</span>,
    color: '#fb923c',
  },
]

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-80 h-80 bg-accent opacity-[0.05] bottom-0 left-1/2" style={{position:'absolute'}} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center gap-4 mb-20"
        >
          <span className="section-tag">Education</span>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">
            Academic <span className="gradient-text">journey</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Timeline */}
          <div>
            <h3 className="font-display font-semibold text-white text-xl mb-8 flex items-center gap-2">
              <HiAcademicCap className="text-accent-light" size={22} /> Education
            </h3>

            <div className="relative flex flex-col gap-0">
              {/* Vertical line */}
              <div className="absolute left-5 top-0 bottom-0 w-px"
                style={{ background: 'linear-gradient(to bottom, #7c6af7, transparent)' }} />

              {EDUCATION.map(({ degree, institution, period, type, accent }, i) => (
                <motion.div
                  key={degree}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.13 }}
                  className="relative pl-14 pb-10 last:pb-0"
                >
                  {/* Dot */}
                  <div className="absolute left-3 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: accent, background: '#050508' }}>
                    <div className="w-2 h-2 rounded-full" style={{ background: accent }} />
                  </div>

                  <div className="glass glass-hover rounded-xl p-5 flex flex-col gap-2">
                    <span className="font-mono text-xs tracking-widest uppercase"
                      style={{ color: accent }}>{type}</span>
                    <h4 className="font-display font-semibold text-white text-sm leading-tight">{degree}</h4>
                    <p className="font-body text-gray-400 text-xs">{institution}</p>
                    <p className="font-mono text-xs text-gray-600">{period}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="font-display font-semibold text-white text-xl mb-8 flex items-center gap-2">
              <HiBadgeCheck className="text-accent-light" size={22} /> Certifications
            </h3>

            <div className="flex flex-col gap-4">
              {CERTS.map(({ title, issuer, date, icon, color }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.13 }}
                  whileHover={{ y: -4 }}
                  className="glass glass-hover rounded-xl p-6 flex items-center gap-5"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                    {icon}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h4 className="font-display font-semibold text-white text-sm">{title}</h4>
                    <p className="font-body text-gray-500 text-xs">{issuer}</p>
                    {date && <p className="font-mono text-xs text-gray-600">{date}</p>}
                  </div>
                  <div className="ml-auto">
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-xs"
                      style={{ background: `${color}10`, color, border: `1px solid ${color}25` }}>
                      <HiBadgeCheck size={12} /> Certified
                    </span>
                  </div>
                </motion.div>
              ))}

              {/* Experience card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.45 }}
                whileHover={{ y: -4 }}
                className="glass rounded-xl p-6 mt-2"
                style={{ border: '1px solid rgba(124,106,247,0.2)' }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(124,106,247,0.12)', border: '1px solid rgba(124,106,247,0.25)' }}>
                    <span className="text-accent-light font-display font-bold text-lg">AI</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-xs text-accent-light tracking-wide uppercase">Work Experience</span>
                    <h4 className="font-display font-semibold text-white text-sm">AI Intern</h4>
                    <p className="font-body text-gray-500 text-xs">Plasmid Innovation</p>
                    <p className="font-mono text-xs text-gray-600">August 2024  October 2024</p>
                    <ul className="mt-2 flex flex-col gap-1">
                      {[
                        'Data preprocessing, analysis & visualization for AI/ML projects',
                        'Python-based analytics and Power BI reporting',
                      ].map(pt => (
                        <li key={pt} className="flex items-start gap-2 font-body text-xs text-gray-400">
                          <span className="text-accent mt-0.5"></span> {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
