import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiDatabase, FiCode, FiBarChart2, FiCloud } from 'react-icons/fi'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: 'easeOut' } }
})

const STATS = [
  { value: '3+', label: 'Projects Built' },
  { value: 'Fresher', label: 'Experience' },
  { value: '10+', label: 'Technologies' },
  { value: '2024', label: 'AI Intern' },
]

const TRAITS = [
  { icon: <FiDatabase size={20}/>, title: 'Data Analysis', desc: 'Expert in Python (Pandas, NumPy), SQL, Excel  extracting insights from complex datasets.' },
  { icon: <FiBarChart2 size={20}/>, title: 'Data Visualization', desc: 'Building interactive dashboards with Power BI and Matplotlib that drive real decisions.' },
  { icon: <FiCode size={20}/>, title: 'Full-Stack Dev', desc: 'React.js frontends + FastAPI backends with WebSocket, REST APIs, and Docker.' },
  { icon: <FiCloud size={20}/>, title: 'DevOps & Cloud', desc: 'Kubernetes, Docker Compose, deployed on Vercel and Render with CI/CD pipelines.' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-80 h-80 bg-accent opacity-[0.05] -top-20 right-0" style={{position:'absolute'}} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={fadeUp(0)} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col items-center text-center gap-4 mb-20"
        >
          <span className="section-tag">About Me</span>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">
            Passionate about <span className="gradient-text">data & code</span>
          </h2>
          <p className="font-body text-gray-400 max-w-xl text-lg">
            I bridge the gap between raw data and meaningful stories, while building the tools that tell them.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {STATS.map(({ value, label }) => (
            <div key={label} className="glass glass-hover rounded-2xl p-6 text-center">
              <p className="font-display font-black text-3xl gradient-text-primary">{value}</p>
              <p className="font-body text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio text */}
          <motion.div
            variants={fadeUp(0.15)} initial="hidden" animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-5"
          >
            <h3 className="font-display font-bold text-2xl text-white">A bit about me</h3>
            <p className="font-body text-gray-400 leading-relaxed">
              I'm an ambitious BCA graduate from Don Bosco College with a deep love for two worlds:
              data analytics and full-stack development. My journey started with curiosity about
              how numbers can tell stories, and evolved into building real-world systems.
            </p>
            <p className="font-body text-gray-400 leading-relaxed">
              As an AI Intern at <span className="text-accent-light font-medium">Plasmid Innovation</span>,
              I worked on data preprocessing, analysis, and visualization for ML projects  sharpening
              my skills in Python and Power BI. I enjoy building dashboards that give instant clarity
              and APIs that power seamless experiences.
            </p>
            <p className="font-body text-gray-400 leading-relaxed">
              When I'm not coding, I'm exploring new tools in the DevOps/cloud space  Kubernetes,
              Docker, and deployment pipelines fascinate me. I'm eager to join a team where I can
              contribute meaningfully from day one.
            </p>

            <div className="flex flex-wrap gap-3 mt-2">
              {['Chennai, India', 'BCA Graduate', 'Open to Remote'].map(tag => (
                <span key={tag} className="section-tag">{tag}</span>
              ))}
            </div>

            <a
              href="mailto:lincylincy936@gmail.com"
              className="btn-primary text-white self-start mt-2"
            >
              Download Resume
            </a>
          </motion.div>

          {/* Trait cards */}
          <motion.div
            variants={fadeUp(0.25)} initial="hidden" animate={inView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {TRAITS.map(({ icon, title, desc }, i) => (
              <motion.div
                key={title}
                whileHover={{ y: -4 }}
                className="glass glass-hover rounded-2xl p-5 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-accent-light"
                  style={{background:'rgba(124,106,247,0.12)'}}>
                  {icon}
                </div>
                <h4 className="font-display font-semibold text-white text-sm">{title}</h4>
                <p className="font-body text-gray-500 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
