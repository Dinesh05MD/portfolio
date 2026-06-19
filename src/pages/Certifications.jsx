import { useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'

const certs = [
  {id:1,title:'CompTIA Security+',issuer:'CompTIA',date:'Jan 2024',status:'Active',credentialId:'COMP001-SEC-2024',skills:['Network Security','Threats & Vulnerabilities','Cryptography','Risk Management'],color:'pink',icon:'🛡',image:null},
  {id:2,title:'Certified Ethical Hacker (CEH)',issuer:'EC-Council',date:'Jun 2024',status:'Active',credentialId:'ECC-CEH-2024',skills:['Penetration Testing','Ethical Hacking','Vulnerability Assessment','Network Defense'],color:'purple',icon:'⚔',image:null},
  {id:3,title:'Cisco CCNA',issuer:'Cisco',date:'Mar 2023',status:'Active',credentialId:'CSCO-CCNA-2023',skills:['Routing & Switching','TCP/IP','VLAN','Network Troubleshooting'],color:'blue',icon:'⬡',image:null},
  {id:4,title:'TryHackMe - Jr Pentester',issuer:'TryHackMe',date:'Nov 2023',status:'Active',credentialId:'THM-JPT-2023',skills:['Web App Pentesting','Network Exploitation','Privilege Escalation','Post-Exploitation'],color:'teal',icon:'◈',image:null},
  {id:5,title:'Google Cybersecurity Certificate',issuer:'Google / Coursera',date:'Aug 2023',status:'Active',credentialId:'GOOG-CYBER-2023',skills:['SIEM Tools','Incident Response','Python Security','Linux Security'],color:'pink',icon:'◉',image:null},
  {id:6,title:'OWASP Top 10',issuer:'OWASP',date:'In Progress',status:'In Progress',credentialId:null,skills:['Web Security','OWASP Vulnerabilities','Secure Coding','Application Security'],color:'purple',icon:'✦',image:null},
]
const clr={pink:'text-tok-pink border-tok-pink/30 bg-tok-pink/5',purple:'text-tok-purple border-tok-purple/30 bg-tok-purple/5',blue:'text-tok-blue border-tok-blue/30 bg-tok-blue/5',teal:'text-tok-teal border-tok-teal/30 bg-tok-teal/5'}
const top={pink:'bg-tok-pink',purple:'bg-tok-purple',blue:'bg-tok-blue',teal:'bg-tok-teal'}

function Modal({cert,onClose}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-tok-black/90 backdrop-blur-sm" onClick={onClose}>
      <div className="relative max-w-3xl w-full tok-card rounded-2xl overflow-hidden" onClick={e=>e.stopPropagation()}>
        <div className="h-0.5 bg-gradient-to-r from-tok-pink via-tok-purple to-tok-blue"/>
        <div className="flex items-center justify-between px-5 py-4 border-b border-tok-border">
          <div>
            <div className="font-display text-base tracking-wide text-tok-white">{cert.title}</div>
            <div className="font-mono text-xs text-tok-muted mt-0.5">{cert.issuer} · {cert.date}</div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg border border-tok-border flex items-center justify-center text-tok-muted hover:text-tok-pink hover:border-tok-pink transition-all duration-200 text-sm">✕</button>
        </div>
        <div className="p-4 bg-tok-void">
          <img src={cert.image} alt={cert.title} className="w-full h-auto rounded-xl border border-tok-border object-contain max-h-[70vh]"/>
        </div>
        {cert.credentialId&&<div className="px-5 py-3 border-t border-tok-border font-mono text-xs"><span className="text-tok-muted">ID: </span><span className="text-tok-pink">{cert.credentialId}</span></div>}
      </div>
    </div>
  )
}

export default function Certifications() {
  const [modal,setModal] = useState(null)
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 relative">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-1/2 -left-40 w-72 h-72 rounded-full bg-tok-purple/15 blur-[100px]"/>
        <div className="absolute top-1/3 -right-40 w-72 h-72 rounded-full bg-tok-pink/10 blur-[100px]"/>
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal direction="up">
          <div className="mb-12">
            <div className="section-tag mb-4">Credentials</div>
            <h1 className="font-display text-6xl text-tok-white tracking-widest leading-none">
              CERTIFI<span className="text-tok-pink">CATIONS</span>
            </h1>
            <div className="neon-divider mt-4 w-48 mb-4"/>
            <p className="text-tok-muted text-sm max-w-xl">Industry-recognized credentials validating expertise across cybersecurity domains.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={80}>
          <div className="flex flex-wrap gap-3 mb-10">
            {[{l:'Earned',v:certs.filter(c=>c.status==='Active').length},{l:'In Progress',v:certs.filter(c=>c.status==='In Progress').length},{l:'Issuers',v:new Set(certs.map(c=>c.issuer)).size},{l:'With Image',v:certs.filter(c=>c.image).length}].map(s=>(
              <div key={s.l} className="tok-card rounded-xl px-5 py-3 flex items-center gap-3">
                <span className="font-display text-2xl text-tok-pink">{s.v}</span>
                <span className="font-mono text-xs text-tok-muted">{s.l}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((cert,i)=>(
            <ScrollReveal key={cert.id} direction="up" delay={i*70}>
              <div className="tok-card rounded-2xl overflow-hidden flex flex-col group h-full">
                <div className={`h-0.5 ${top[cert.color]}`}/>
                {cert.image&&(
                  <div className="relative overflow-hidden cursor-pointer" onClick={()=>setModal(cert)}>
                    <img src={cert.image} alt={cert.title} className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-105"/>
                    <div className="absolute inset-0 bg-tok-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="font-mono text-xs text-tok-pink border border-tok-pink px-3 py-1.5 rounded-lg">VIEW CERT</div>
                    </div>
                  </div>
                )}
                <div className="p-5 flex flex-col gap-4 flex-1">
                  <div className="flex items-start gap-3">
                    <div className={`w-11 h-11 rounded-xl border ${clr[cert.color]} flex items-center justify-center text-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>{cert.icon}</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-base tracking-wide text-tok-white group-hover:text-tok-pink transition-colors duration-300 leading-snug">{cert.title}</h3>
                      <div className="font-mono text-xs text-tok-muted mt-1">{cert.issuer}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs px-2.5 py-1 border rounded-full flex items-center ${clr[cert.color]}`}>
                      {cert.status==='Active'&&<span className="inline-block w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse"/>}
                      {cert.status}
                    </span>
                    <span className="font-mono text-xs text-tok-muted">{cert.date}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map(s=><span key={s} className="chip">{s}</span>)}
                  </div>
                  <div className="mt-auto pt-3 border-t border-tok-border flex items-center justify-between">
                    {cert.credentialId?<span className="font-mono text-xs text-tok-muted truncate">ID: <span className="text-tok-pink">{cert.credentialId}</span></span>:<span className="font-mono text-xs text-tok-muted italic">No ID yet</span>}
                    {cert.image&&<button onClick={()=>setModal(cert)} className="font-mono text-xs text-tok-pink hover:text-tok-white transition-colors ml-2 flex-shrink-0">View →</button>}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={200}>
          <div className="mt-10 tok-card rounded-xl p-5 border-dashed flex gap-4 items-start">
            <span className="text-tok-pink text-lg flex-shrink-0 mt-0.5">ℹ</span>
            <div>
              <div className="font-mono text-xs text-tok-pink tracking-widest mb-1">HOW TO ADD CERTIFICATE IMAGES</div>
              <p className="text-tok-muted text-sm leading-relaxed">Place your image in <code className="font-mono text-xs bg-tok-void text-tok-white px-1 py-0.5 rounded">public/certs/</code>, then set <code className="font-mono text-xs bg-tok-void text-tok-pink px-1 py-0.5 rounded">image: '/certs/filename.jpg'</code> in Certifications.jsx.</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
      {modal&&<Modal cert={modal} onClose={()=>setModal(null)}/>}
    </div>
  )
}
