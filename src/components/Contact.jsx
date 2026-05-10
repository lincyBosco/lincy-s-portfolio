import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiSend, FiMail, FiMapPin, FiLinkedin, FiGithub, FiLoader } from 'react-icons/fi'
import { HiCheckCircle, HiXCircle } from 'react-icons/hi'
import { sendEmail } from '../utils/sendEmail'

const CONTACT_INFO = [
  { icon: <FiMail />, label: 'Email', value: 'lincylincy936@gmail.com', href: 'mailto:lincylincy936@gmail.com' },
  { icon: <FiLinkedin />, label: 'LinkedIn', value: 'linkedin.com/in/lincyd08', href: 'https://linkedin.com/in/lincyd08' },
  { icon: <FiGithub />, label: 'GitHub', value: 'github.com/lincyBosco', href: 'https://github.com/lincyBosco' },
  { icon: <FiMapPin />, label: 'Location', value: 'Chennai, India', href: null },
]

const INITIAL = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [serverError, setServerError] = useState('')

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.message.trim()) e.message = 'Message is required'
    else if (form.message.length < 10) e.message = 'Message is too short'
    return e
  }

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors(err => ({ ...err, [e.target.name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }

    setStatus('loading')
    setServerError('')

    try {
      const result = await sendEmail(form)
      if (result.success) {
        setStatus('success')
        setForm(INITIAL)
      } else {
        throw new Error(result.message)
      }
    } catch (err) {
      setStatus('error')
      setServerError(err.message)
    }
  }

  return (
    <section id="contact" ref={ref} className="relative py-28 overflow-hidden">
      <div className="glow-orb w-96 h-96 bg-accent opacity-[0.06] -top-20 right-0" style={{position:'absolute'}} />
      <div className="glow-orb w-64 h-64 bg-rose opacity-[0.04] bottom-0 left-0" style={{position:'absolute'}} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center gap-4 mb-20"
        >
          <span className="section-tag">Contact</span>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white">
            Let's <span className="gradient-text">work together</span>
          </h2>
          <p className="font-body text-gray-400 max-w-lg text-lg">
            Open to full-time roles, internships, and freelance opportunities. Drop me a message!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {CONTACT_INFO.map(({ icon, label, value, href }) => (
              <div key={label} className="glass glass-hover rounded-xl p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent-light shrink-0">
                  {icon}
                </div>
                <div>
                  <p className="font-mono text-xs text-gray-600 uppercase tracking-wider">{label}</p>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer"
                      className="font-body text-sm text-gray-300 hover:text-accent-light transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="font-body text-sm text-gray-300">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Availability badge */}
            <div className="glass rounded-xl p-5 mt-2" style={{border:'1px solid rgba(74,222,128,0.2)'}}>
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <div>
                  <p className="font-display font-semibold text-white text-sm">Available for hire</p>
                  <p className="font-body text-xs text-gray-500 mt-0.5">Open to opportunities in Chennai or Remote</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 py-12 text-center"
                >
                  <HiCheckCircle className="text-green-400" size={56} />
                  <h3 className="font-display font-bold text-xl text-white">Message Sent!</h3>
                  <p className="font-body text-gray-400 text-sm max-w-xs">
                    Thanks for reaching out. I'll get back to you within 24 hours.
                  </p>
                  <button onClick={() => setStatus('idle')} className="btn-outline mt-2">
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-xs text-gray-500 uppercase tracking-wider">Name *</label>
                      <input
                        name="name" value={form.name} onChange={handleChange}
                        placeholder="Your full name"
                        className={`input-field ${errors.name ? 'border-red-500/60' : ''}`}
                      />
                      {errors.name && <p className="font-body text-xs text-red-400">{errors.name}</p>}
                    </div>
                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-xs text-gray-500 uppercase tracking-wider">Email *</label>
                      <input
                        name="email" type="email" value={form.email} onChange={handleChange}
                        placeholder="your@email.com"
                        className={`input-field ${errors.email ? 'border-red-500/60' : ''}`}
                      />
                      {errors.email && <p className="font-body text-xs text-red-400">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-xs text-gray-500 uppercase tracking-wider">Subject *</label>
                    <input
                      name="subject" value={form.subject} onChange={handleChange}
                      placeholder="What's this about?"
                      className={`input-field ${errors.subject ? 'border-red-500/60' : ''}`}
                    />
                    {errors.subject && <p className="font-body text-xs text-red-400">{errors.subject}</p>}
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-xs text-gray-500 uppercase tracking-wider">Message *</label>
                    <textarea
                      name="message" value={form.message} onChange={handleChange}
                      placeholder="Tell me about your project or opportunity"
                      rows={5}
                      className={`input-field resize-none ${errors.message ? 'border-red-500/60' : ''}`}
                    />
                    {errors.message && <p className="font-body text-xs text-red-400">{errors.message}</p>}
                  </div>

                  {/* Server error */}
                  {status === 'error' && (
                    <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/25">
                      <HiXCircle className="text-red-400 shrink-0" size={18} />
                      <p className="font-body text-sm text-red-400">{serverError || 'Failed to send. Please try again.'}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary text-white flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <>
                        <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                          <FiLoader size={16} />
                        </motion.span>
                        Sending
                      </>
                    ) : (
                      <><FiSend size={16} /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
