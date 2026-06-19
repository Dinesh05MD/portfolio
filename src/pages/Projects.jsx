import { useState } from 'react'
import ProjectCard  from '../components/ProjectCard'
import ScrollReveal from '../components/ScrollReveal'
import { projects } from '../data/projects'

const filters = ['All','Active','In Progress','Completed']

export default function Projects() {
  const [f, setF] = useState('All')
  const [q, setQ] = useState('')
  const filtered = projects.filter(p =>
    (f==='All'||p.status===f) &&
    (p.title.toLowerCase().includes(q.toLowerCase())||p.description.toLowerCase().includes(q.toLowerCase()))
  )

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 relative">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-1/3 -left-40 w-72 h-72 rounded-full bg-tok-pink/10 blur-[100px]"/>
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal direction="up">
          <div className="mb-10">
            <div className="section-tag mb-4">Portfolio</div>
            <h1 className="font-display text-6xl text-tok-white tracking-widest leading-none">
              MY <span className="text-tok-pink">PROJECTS</span>
            </h1>
            <div className="neon-divider mt-4 w-48 mb-4"/>
            <p className="text-tok-muted text-sm max-w-xl">Security tools, research projects and experiments.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-tok-pink font-mono text-sm">{'>'}</span>
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search projects..."
                className="tok-input w-full pl-8 pr-4 py-2.5 rounded-xl text-sm"/>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map(fi=>(
                <button key={fi} onClick={()=>setF(fi)}
                  className={`px-4 py-2 rounded-xl font-mono text-xs tracking-widest transition-all duration-200 ${
                    f===fi?'bg-gradient-to-r from-tok-pink to-tok-purple text-white':'tok-card text-tok-muted hover:text-tok-white'
                  }`}>
                  {fi.toUpperCase()}
                  {fi!=='All'&&<span className="ml-1.5 opacity-60">({projects.filter(p=>p.status===fi).length})</span>}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p,i)=>(
            <ScrollReveal key={p.id} direction="up" delay={i*60}>
              <ProjectCard project={p}/>
            </ScrollReveal>
          ))}
        </div>
        {!filtered.length&&<div className="text-center py-20 text-tok-muted font-mono text-sm">// NO RESULTS</div>}
      </div>
    </div>
  )
}
