import { useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'
import SkillRadar   from '../components/SkillRadar'

const cats = [
  {
    id: 'offensive', label: 'Offensive Security', icon: '⚔',
    desc: 'Attack techniques, exploitation & red teaming',
    skills: [
      'Penetration Testing','Web App Hacking','Network Exploitation',
      'OWASP Top 10','Burp Suite','SQLMap','Metasploit',
      'Social Engineering','Privilege Escalation','Reverse Engineering',
      'Buffer Overflow','Nikto','Aircrack-ng',
    ],
  },
  {
    id: 'defensive', label: 'Defensive Security', icon: '🛡',
    desc: 'Detection, incident response & system hardening',
    skills: [
      'Incident Response','Threat Intelligence','SIEM / Splunk',
      'Log Analysis','Malware Analysis','Digital Forensics',
      'Snort / Suricata','Firewall Rules','System Hardening',
      'Vulnerability Assessment','BloodHound','Responder',
    ],
  },
  {
    id: 'networking', label: 'Networking', icon: '⬡',
    desc: 'Protocols, infrastructure & traffic analysis',
    skills: [
      'TCP/IP & Protocols','Wireshark','Packet Analysis',
      'Routing & Switching','VPN & Tunneling','DNS & HTTP',
      'VLAN','Cisco IOS','Nmap','Network Architecture',
      'Firewall Config','Cisco CCNA',
    ],
  },
  {
    id: 'code', label: 'Programming', icon: '</>',
    desc: 'Scripting, automation & tool development',
    skills: [
      'Python','Bash Scripting','JavaScript',
      'C / C++','PowerShell','SQL',
      'Docker','Git','Linux','REST APIs',
    ],
  },
]

const tools = [
  'Kali Linux','Metasploit','Burp Suite','Nmap','Wireshark',
  'OWASP ZAP','Snort','Ghidra','John the Ripper','Hashcat',
  'Nikto','SQLMap','Aircrack-ng','Docker','BloodHound',
  'Responder','Volatility','Autopsy','Maltego','CyberChef',
]

export default function Skills() {
  const [active, setActive] = useState('offensive')
  const cat = cats.find(c => c.id === active)

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 relative">
      {/* Ambient glows */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-1/4 -right-40 w-80 h-80 rounded-full bg-tok-purple/15 blur-[100px]" />
        <div className="absolute bottom-1/4 -left-40 w-80 h-80 rounded-full bg-tok-pink/10 blur-[100px]" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">

        {/* ── Header ── */}
        <ScrollReveal direction="up">
          <div className="mb-14">
            <div className="section-tag mb-4">Capabilities</div>
            <h1 className="font-display text-6xl text-tok-white tracking-widest leading-none">
              MY <span className="text-tok-pink">SKILLS</span>
            </h1>
            <div className="neon-divider mt-5 w-48" />
          </div>
        </ScrollReveal>

        {/* ── Skill Radar ── */}
        <ScrollReveal direction="up" delay={80}>
          <div className="tok-card rounded-2xl p-8 mb-10 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-shrink-0">
              <SkillRadar size={260} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <p className="font-mono text-xs text-tok-pink tracking-widest mb-3 flex items-center gap-2 justify-center md:justify-start">
                <span className="w-4 h-px bg-tok-pink" /> SKILL RADAR
              </p>
              <h2 className="font-display text-3xl text-tok-white tracking-widest mb-4 leading-snug">
                CORE <span className="text-tok-pink">COMPETENCIES</span>
              </h2>
              <p className="text-tok-muted text-base leading-relaxed mb-6">
                A visual overview of my key competency areas — from offensive
                techniques and network defense to programming and forensics.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {cats.map(c => (
                  <span key={c.id}
                    className="font-mono text-xs px-3 py-1.5 rounded-full border border-tok-border text-tok-muted bg-tok-panel">
                    {c.icon} {c.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* ── Category tabs ── */}
        <ScrollReveal direction="up" delay={100}>
          <div className="flex flex-wrap gap-2.5 mb-8">
            {cats.map(c => (
              <button key={c.id} onClick={() => setActive(c.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-sm tracking-wider transition-all duration-300 ${
                  active === c.id
                    ? 'bg-gradient-to-r from-tok-pink to-tok-purple text-white shadow-neon-pink scale-[1.03]'
                    : 'tok-card text-tok-muted hover:text-tok-white hover:scale-[1.02]'
                }`}>
                <span className="text-base">{c.icon}</span>
                <span>{c.label}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* ── Skills for active category ── */}
        <ScrollReveal key={active} direction="up" delay={0}>
          <div className="tok-card rounded-2xl p-8 mb-8">
            {/* Category header */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-tok-pink/20 to-tok-purple/20 border border-tok-border flex items-center justify-center text-2xl flex-shrink-0">
                {cat.icon}
              </div>
              <div>
                <h2 className="font-display text-2xl text-tok-white tracking-widest leading-none mb-1">
                  {cat.label.toUpperCase()}
                </h2>
                <p className="text-tok-muted text-sm font-body">{cat.desc}</p>
              </div>
            </div>

            <div className="neon-divider mb-7" />

            {/* Skill chips */}
            <div className="flex flex-wrap gap-3">
              {cat.skills.map((skill, i) => (
                <span
                  key={skill}
                  className="font-mono text-sm px-4 py-2 rounded-full border border-tok-border bg-tok-panel text-tok-white hover:border-tok-pink hover:text-tok-pink hover:shadow-[0_0_12px_rgba(255,45,120,0.35)] transition-all duration-250 cursor-default select-none"
                  style={{ transitionDelay: `${i * 20}ms` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* ── All categories overview ── */}
        <ScrollReveal direction="up" delay={120}>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {cats.filter(c => c.id !== active).map(c => (
              <button key={c.id} onClick={() => setActive(c.id)}
                className="tok-card rounded-xl p-5 text-left group hover:border-tok-pink/40 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xl">{c.icon}</span>
                  <div>
                    <div className="font-display text-base tracking-wide text-tok-white group-hover:text-tok-pink transition-colors duration-300">
                      {c.label}
                    </div>
                    <div className="font-mono text-xs text-tok-muted mt-0.5">{c.desc}</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.skills.slice(0, 5).map(s => (
                    <span key={s}
                      className="font-mono text-xs px-3 py-1 rounded-full border border-tok-border bg-tok-panel text-tok-muted">
                      {s}
                    </span>
                  ))}
                  {c.skills.length > 5 && (
                    <span className="font-mono text-xs px-3 py-1 rounded-full border border-tok-pink/30 bg-tok-pink/5 text-tok-pink">
                      +{c.skills.length - 5} more
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* ── Tools ── */}
        <ScrollReveal direction="up" delay={140}>
          <div className="tok-card rounded-2xl p-7">
            <p className="font-mono text-xs text-tok-pink tracking-widest mb-2 flex items-center gap-2">
              <span className="w-4 h-px bg-tok-pink" /> TOOLS & TECHNOLOGIES
            </p>
            <p className="text-tok-muted text-sm mb-6">Security tools and platforms I work with regularly</p>
            <div className="flex flex-wrap gap-3">
              {tools.map(t => (
                <span key={t}
                  className="font-mono text-sm px-4 py-2 rounded-full border border-tok-border bg-tok-panel text-tok-muted hover:text-tok-blue hover:border-tok-blue/50 hover:shadow-[0_0_10px_rgba(0,212,255,0.25)] transition-all duration-200 cursor-default">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

      </div>
    </div>
  )
}
