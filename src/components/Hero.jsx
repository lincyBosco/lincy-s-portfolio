import { motion } from 'framer-motion'
import { HiArrowDown } from 'react-icons/hi'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { SiPython, SiReact, SiDocker, SiMysql, SiFastapi } from 'react-icons/si'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: d, ease: 'easeOut' } })
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated background orbs */}
      <div className="glow-orb w-[500px] h-[500px] bg-accent opacity-[0.07] -top-40 -left-40 animate-pulse-glow" style={{position:'absolute'}} />
      <div className="glow-orb w-[400px] h-[400px] bg-rose opacity-[0.05] top-1/2 -right-32 animate-pulse-glow" style={{position:'absolute',animationDelay:'1.5s'}} />
      <div className="glow-orb w-[300px] h-[300px] bg-cyan opacity-[0.04] bottom-0 left-1/3 animate-pulse-glow" style={{position:'absolute',animationDelay:'3s'}} />

      {/* Grid texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{backgroundImage:'linear-gradient(rgba(124,106,247,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,106,247,1) 1px, transparent 1px)', backgroundSize:'60px 60px'}} />

      <div className="max-w-6xl mx-auto px-6 w-full pt-[70px]">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-70px)] py-16">
          {/* Left  text */}
          <div className="flex flex-col gap-7">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.1}>
              <span className="section-tag">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Open to Opportunities
              </span>
            </motion.div>

            <div>
              <motion.h1
                variants={fadeUp} initial="hidden" animate="visible" custom={0.2}
                className="font-display font-black text-5xl md:text-6xl xl:text-7xl leading-[1.05] tracking-tight text-white"
              >
                Hi, I'm <br />
                <span className="gradient-text">Lincy D</span>
              </motion.h1>

              <motion.div
                variants={fadeUp} initial="hidden" animate="visible" custom={0.35}
                className="mt-4 flex items-center gap-3"
              >
                <span className="font-mono text-accent-light text-sm tracking-wide">// </span>
                <span className="font-mono text-gray-400 text-sm">
                  Data Analyst <span className="text-accent"></span> FullStack Developer
                </span>
              </motion.div>
            </div>

            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={0.45}
              className="font-body text-gray-400 text-lg leading-relaxed max-w-lg"
            >
              BCA graduate passionate about turning raw data into actionable insights
              and building high-performance web applications. Skilled in Python, Power BI,
              React.js, and FastAPI.
            </motion.p>

            {/* Floating tech badges */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={0.55}
              className="flex flex-wrap gap-2.5"
            >
              {[
                { icon: <SiPython size={14}/>, label: 'Python' },
                { icon: <SiReact size={14}/>, label: 'React.js' },
                { icon: <SiMysql size={14}/>, label: 'SQL' },
                { icon: <SiDocker size={14}/>, label: 'Docker' },
                { icon: <SiFastapi size={14}/>, label: 'FastAPI' },
                { icon: <SiMysql size={14}/>, label: 'Power BI' },
              ].map(({ icon, label }) => (
                <span key={label}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs text-gray-300"
                  style={{background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)'}}>
                  {icon && <span className="text-accent-light">{icon}</span>}
                  {label}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={0.65}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => document.querySelector('#projects')?.scrollIntoView({behavior:'smooth'})}
                className="btn-primary text-white"
              >
                View My Work
              </button>
              <a href="mailto:lincylincy936@gmail.com" className="btn-outline">
                Let's Talk
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={0.75}
              className="flex items-center gap-5"
            >
              <span className="font-mono text-xs text-gray-600">Follow me</span>
              <div className="w-8 h-px bg-gray-700" />
              {[
                { icon: <FiGithub size={18}/>, href: 'https://github.com/lincyBosco', label: 'GitHub' },
                { icon: <FiLinkedin size={18}/>, href: 'https://linkedin.com/in/lincyd08', label: 'LinkedIn' },
                { icon: <FiMail size={18}/>, href: 'mailto:lincylincy936@gmail.com', label: 'Email' },
              ].map(({ icon, href, label }) => (
                <motion.a
                  key={label} href={href} target="_blank" rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, color: '#a89df9' }}
                  className="text-gray-500 hover:text-accent-light transition-colors"
                >
                  {icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right  avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="flex justify-center items-center lg:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Ripple rings */}
              <div className="ripple-ring" />
              <div className="ripple-ring-2" />

              {/* Orbiting dot */}
              <motion.div
                className="absolute w-4 h-4 rounded-full bg-accent shadow-lg shadow-accent/50"
                style={{ top: '10%', left: '50%', transformOrigin: 'center 130px' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute w-3 h-3 rounded-full bg-rose shadow-lg shadow-rose/50"
                style={{ top: '50%', left: '10%', transformOrigin: '130px center' }}
                animate={{ rotate: -360 }}
                transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
              />

              {/* Avatar circle */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-8 rounded-full overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #13131e, #1a1a2e)', border: '2px solid rgba(124,106,247,0.3)' }}
              >
                {/* Profile image */}
                <img src="/profile.jpeg" alt="Lincy D" className="w-full h-full object-cover rounded-full" />
              </motion.div>

              {/* Floating info cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -left-4 top-1/4 glass rounded-xl px-4 py-3 flex items-center gap-3 shadow-xl"
              >
                <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                  <SiDocker size={16} className="text-accent-light" />
                </div>
                <div>
                  <p className="font-mono text-xs text-gray-500">Python</p>
                  <p className="font-display text-sm text-white font-semibold">Docker</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="absolute -right-4 bottom-1/4 glass rounded-xl px-4 py-3 flex items-center gap-3 shadow-xl"
              >
                <div className="w-8 h-8 rounded-lg bg-rose/20 flex items-center justify-center">
                  <SiReact size={16} className="text-rose" />
                </div>
                <div>
                  <p className="font-mono text-xs text-gray-500">Frontend</p>
                  <p className="font-display text-sm text-white font-semibold">React.js</p>
                </div>
              </motion.div>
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
          <span className="font-mono text-xs text-gray-600 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <HiArrowDown className="text-gray-600" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
