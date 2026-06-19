import ScrollReveal from '../components/ScrollReveal'

export default function About() {
  const timeline = [
    {year:'2024',title:'Security Research Internship',org:'CyberSec Labs',desc:'Conducted vulnerability assessments and penetration testing on client infrastructure.'},
    {year:'2023',title:'B.Tech in Computer Science',org:'Anna University',desc:'Specializing in Network Security and Cryptography. CGPA: 8.7/10.'},
    {year:'2023',title:'First CTF Win',org:'HackTheBox India',desc:'Captured top 10 in national CTF competition, focusing on web exploitation and forensics.'},
    {year:'2022',title:'Network Admin Role',org:'College IT Dept',desc:'Managed campus network infrastructure, implemented firewall rules and monitoring.'},
  ]
  const interests = [
    {icon:'⚔',label:'Offensive Security',desc:'Red teaming & pentesting'},
    {icon:'🛡',label:'Network Defense',desc:'IDS/IPS & traffic analysis'},
    {icon:'◈',label:'CTF Competitions',desc:'Web, crypto & forensics'},
    {icon:'✦',label:'Security Research',desc:'Vuln discovery & writeups'},
  ]

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 relative">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-1/3 -left-40 w-72 h-72 rounded-full bg-tok-purple/15 blur-[100px]"/>
        <div className="absolute bottom-1/3 -right-40 w-72 h-72 rounded-full bg-tok-pink/10 blur-[100px]"/>
      </div>
      <div className="max-w-5xl mx-auto relative z-10">

        <ScrollReveal direction="up">
          <div className="mb-14">
            <div className="section-tag mb-4">About Me</div>
            <h1 className="font-display text-6xl text-tok-white tracking-widest leading-none">
              WHO AM <span className="text-tok-pink">I</span>
            </h1>
            <div className="neon-divider mt-4 w-48"/>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-5 gap-6 mb-14">
          <ScrollReveal direction="left" delay={0} className="md:col-span-2">
            <div className="tok-card rounded-2xl overflow-hidden h-full">
              <div className="h-1 bg-gradient-to-r from-tok-pink via-tok-purple to-tok-blue"/>
              <div className="p-6 flex flex-col items-center gap-6">
                <div className="relative mt-2">
                  <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-tok-pink/20 to-tok-purple/20 border border-tok-border flex items-center justify-center shadow-neon-pink">
                    <span className="font-display text-4xl text-tok-white">DM</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-tok-pink border-2 border-tok-void badge-glow"/>
                </div>
                <div className="text-center">
                  <h2 className="font-display text-xl tracking-widest text-tok-white">DINESH M</h2>
                  <p className="font-mono text-xs text-tok-pink mt-1">Cybersecurity &amp; Network Engineer</p>
                </div>
                <div className="neon-divider w-full"/>
                <div className="w-full space-y-3">
                  {[
                    {k:'Location',v:'Tamil Nadu, India'},
                    {k:'Focus',v:'Offensive Security'},
                    {k:'Status',v:'Open to Opportunities',hot:true},
                  ].map(r=>(
                    <div key={r.k} className="flex items-center justify-between">
                      <span className="font-mono text-xs text-tok-muted">{r.k}</span>
                      <span className={`font-mono text-xs flex items-center gap-1.5 ${r.hot?'text-tok-pink':'text-tok-white'}`}>
                        {r.hot&&<span className="w-1.5 h-1.5 rounded-full bg-tok-pink animate-pulse"/>}
                        {r.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100} className="md:col-span-3 flex flex-col gap-5">
            <div className="tok-card rounded-2xl p-6 flex-1">
              <div className="font-mono text-xs text-tok-pink tracking-widest mb-5 flex items-center gap-2">
                <span className="w-3 h-px bg-tok-pink"/>PROFILE
              </div>
              <div className="space-y-4 text-tok-muted text-[15px] leading-relaxed">
                <p>I'm a passionate <span className="text-tok-pink font-semibold">Cybersecurity and Network Engineering</span> enthusiast based in Tamil Nadu, India. My journey into security began with curiosity about how systems can be broken — and more importantly, how to build them stronger.</p>
                <p>I specialize in <span className="text-tok-blue font-semibold">penetration testing</span>, network defense, and security tool development. I actively participate in CTF competitions and contribute to the security community through open-source projects and writeups.</p>
                <p>When I'm not hunting vulnerabilities, I'm automating security workflows, writing technical blogs, or studying for my next certification.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {interests.map((i,idx)=>(
                <ScrollReveal key={i.label} direction="up" delay={idx*80}>
                  <div className="tok-card rounded-xl p-4 flex items-center gap-3 group">
                    <span className="text-xl group-hover:scale-110 transition-transform duration-300">{i.icon}</span>
                    <div>
                      <div className="font-display text-sm tracking-wide text-tok-white group-hover:text-tok-pink transition-colors duration-300">{i.label}</div>
                      <div className="font-mono text-xs text-tok-muted mt-0.5">{i.desc}</div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Timeline */}
        <ScrollReveal direction="up">
          <div className="section-tag mb-8">Timeline</div>
        </ScrollReveal>
        <div className="relative pl-6 md:pl-10">
          <div className="absolute left-2 md:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-tok-pink via-tok-purple to-transparent"/>
          <div className="space-y-6">
            {timeline.map((item,i)=>(
              <ScrollReveal key={i} direction="left" delay={i*100}>
                <div className="relative flex gap-5 group">
                  <div className="absolute -left-6 md:-left-10 top-5">
                    <div className="tl-dot group-hover:scale-125 transition-transform duration-300"/>
                  </div>
                  <div className="flex-1 tok-card rounded-xl p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="font-display text-base tracking-wide text-tok-white group-hover:text-tok-pink transition-colors">{item.title}</h3>
                      <span className="font-mono text-xs bg-tok-pink/10 text-tok-pink border border-tok-pink/25 px-2.5 py-1 rounded-full flex-shrink-0">{item.year}</span>
                    </div>
                    <div className="font-mono text-xs text-tok-blue mb-2">{item.org}</div>
                    <p className="text-tok-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
