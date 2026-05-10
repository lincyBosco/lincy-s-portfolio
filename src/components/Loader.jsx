import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center"
        style={{ background: '#050508' }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        {/* Glow orbs */}
        <div className="glow-orb w-64 h-64 bg-accent opacity-10 top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2" style={{position:'absolute'}} />
        <div className="glow-orb w-48 h-48 bg-rose opacity-10 bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2" style={{position:'absolute'}} />

        <div className="relative flex flex-col items-center gap-8">
          {/* Animated logo mark */}
          <motion.div
            className="relative w-20 h-20"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
              <circle cx="40" cy="40" r="36" stroke="url(#loaderGrad)" strokeWidth="1.5" strokeDasharray="8 4" />
              <defs>
                <linearGradient id="loaderGrad" x1="0" y1="0" x2="80" y2="80">
                  <stop offset="0%" stopColor="#7c6af7" />
                  <stop offset="100%" stopColor="#f472b6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display font-bold text-2xl gradient-text-primary">L</span>
            </div>
          </motion.div>

          {/* Name */}
          <div className="flex flex-col items-center gap-2">
            <motion.h1
              className="font-display font-bold text-2xl tracking-wider text-white"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              LINCY <span className="gradient-text-primary">D</span>
            </motion.h1>
            <motion.p
              className="font-mono text-xs tracking-widest text-gray-500 uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Portfolio Loading
            </motion.p>
          </div>

          {/* Progress bar */}
          <motion.div
            className="w-48 h-px bg-gray-800 rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #7c6af7, #f472b6)' }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.3 }}
            />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
