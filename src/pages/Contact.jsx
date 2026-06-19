import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

const SVC  = 'YOUR_SERVICE_ID'
const TMPL = 'YOUR_TEMPLATE_ID'
const KEY  = 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const ref = useRef()
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [status, setStatus] = useState(null)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.message.trim() || form.message.length < 10) e.message = 'At least 10 characters'
    return e
  }
  const change = e => { const {name,value} = e.target; setForm(f => ({...f,[name]:value})); if(errors[name]) setErrors(er=>({...er,[name]:''})) }
  const submit = async e => {
    e.preventDefault()
    const errs = validate(); if (Object.keys(errs).length) { setErrors(errs); return }
    setStatus('sending')
    try {
      await emailjs.sendForm(SVC, TMPL, ref.current, KEY)
      setStatus('success'); setForm({name:'',email:'',subject:'',message:''})
      setTimeout(() => setStatus(null), 5000)
    } catch { setStatus('error'); setTimeout(() => setStatus(null), 5000) }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 relative">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-1/4 -right-40 w-80 h-80 rounded-full bg-tok-pink/10 blur-[100px]" />
        <div className="absolute bottom-1/4 -left-40 w-80 h-80 rounded-full bg-tok-purple/15 blur-[100px]" />
      </div>
      <div className="max-w-5xl mx-auto relative z-10 page-enter">
        <div className="mb-12">
          <div className="section-tag mb-4">Get In Touch</div>
          <h1 className="font-display text-6xl text-tok-white tracking-widest leading-none">
            LET'S <span className="text-tok-pink">CONNECT</span>
          </h1>
          <div className="neon-divider mt-4 w-48 mb-4" />
          <p className="text-tok-muted text-sm max-w-xl">Encrypted channel open. Send a message and I'll respond within 24 hours.</p>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {/* Info panel */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="tok-card rounded-2xl p-5">
              <div className="font-mono text-xs text-tok-pink mb-4 flex items-center gap-2"><span className="w-3 h-px bg-tok-pink" />STATUS</div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-tok-pink badge-glow" />
                <span className="font-mono text-xs text-tok-pink">ONLINE</span>
              </div>
              <p className="text-tok-muted text-xs leading-relaxed">Accepting collaborations, job opportunities, security consultations, and CTF team invites.</p>
            </div>

            <div className="tok-card rounded-2xl p-5">
              <div className="font-mono text-xs text-tok-pink mb-4 flex items-center gap-2"><span className="w-3 h-px bg-tok-pink" />CHANNELS</div>
              <div className="space-y-3">
                {[
                  { l:'GitHub',   href:'https://github.com/dineshm',          v:'github.com/dineshm' },
                  { l:'LinkedIn', href:'https://linkedin.com/in/dineshm',     v:'linkedin.com/in/dineshm' },
                  { l:'Email',    href:'mailto:dinesh@example.com',           v:'dinesh@example.com' },
                  { l:'Location', href:null,                                  v:'Tamil Nadu, India' },
                ].map(i => (
                  <div key={i.l} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-tok-muted w-16 flex-shrink-0 pt-0.5">{i.l}</span>
                    {i.href
                      ? <a href={i.href} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-tok-white hover:text-tok-pink transition-colors duration-200 break-all">{i.v}</a>
                      : <span className="font-mono text-xs text-tok-white">{i.v}</span>
                    }
                  </div>
                ))}
              </div>
            </div>

            <div className="tok-card rounded-2xl p-5">
              <div className="font-mono text-xs text-tok-pink mb-4 flex items-center gap-2"><span className="w-3 h-px bg-tok-pink" />RESPONSE TIME</div>
              {[['Email','< 24 hours'],['LinkedIn','< 48 hours'],['GitHub','Same day']].map(([k,v]) => (
                <div key={k} className="flex justify-between mb-2 font-mono text-xs">
                  <span className="text-tok-muted">{k}</span>
                  <span className="text-tok-pink">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            <div className="tok-card rounded-2xl overflow-hidden">
              <div className="h-0.5 bg-gradient-to-r from-tok-pink via-tok-purple to-tok-blue" />
              <div className="p-6 sm:p-8">
                <div className="font-mono text-xs text-tok-pink mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-tok-pink animate-pulse" />SEND MESSAGE
                </div>
                <form ref={ref} onSubmit={submit} className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs text-tok-muted tracking-widest mb-1.5">NAME *</label>
                      <input type="text" name="name" value={form.name} onChange={change} placeholder="Your name"
                        className={`tok-input w-full px-3 py-2.5 rounded-xl text-sm ${errors.name?'border-tok-pink':''}`} />
                      {errors.name && <div className="font-mono text-xs text-tok-pink mt-1">{errors.name}</div>}
                    </div>
                    <div>
                      <label className="block font-mono text-xs text-tok-muted tracking-widest mb-1.5">EMAIL *</label>
                      <input type="email" name="email" value={form.email} onChange={change} placeholder="your@email.com"
                        className={`tok-input w-full px-3 py-2.5 rounded-xl text-sm ${errors.email?'border-tok-pink':''}`} />
                      {errors.email && <div className="font-mono text-xs text-tok-pink mt-1">{errors.email}</div>}
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-tok-muted tracking-widest mb-1.5">SUBJECT</label>
                    <input type="text" name="subject" value={form.subject} onChange={change} placeholder="What's this about?"
                      className="tok-input w-full px-3 py-2.5 rounded-xl text-sm" />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-tok-muted tracking-widest mb-1.5">MESSAGE *</label>
                    <textarea name="message" value={form.message} onChange={change} placeholder="Your message..." rows={6}
                      className={`tok-input w-full px-3 py-2.5 rounded-xl text-sm resize-none ${errors.message?'border-tok-pink':''}`} />
                    {errors.message && <div className="font-mono text-xs text-tok-pink mt-1">{errors.message}</div>}
                  </div>
                  <button type="submit" disabled={status==='sending'}
                    className="btn-pink py-3 px-6 text-sm rounded-xl flex items-center justify-center gap-3 disabled:opacity-50">
                    <span className="flex items-center gap-3">
                      {status === 'sending'
                        ? <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Sending...</>
                        : <><svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-4 h-4"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>Send Message</>
                      }
                    </span>
                  </button>
                  {status === 'success' && <div className="flex items-center gap-2 p-3 bg-tok-pink/10 border border-tok-pink/30 rounded-xl font-mono text-xs text-tok-pink">✓ Message sent — I'll respond soon!</div>}
                  {status === 'error'   && <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-xl font-mono text-xs text-red-400">✗ Failed — please try again or email directly.</div>}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
