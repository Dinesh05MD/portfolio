export default function ProjectCard({ project }) {
  const { title, description, tech, github, live, status } = project
  return (
    <div className="tok-card rounded-xl p-5 flex flex-col gap-4 group">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-tok-pink/20 to-tok-purple/20 border border-tok-border flex items-center justify-center group-hover:from-tok-pink/30 group-hover:to-tok-purple/30 transition-all duration-300">
            <svg viewBox="0 0 24 24" fill="none" stroke="#ff2d78" strokeWidth="2" className="w-4 h-4">
              <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
            </svg>
          </div>
          <h3 className="font-display text-base tracking-wide text-tok-white group-hover:text-tok-pink transition-colors duration-300 leading-tight">
            {title}
          </h3>
        </div>
        {status && (
          <span className={`font-mono text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
            status === 'Active'      ? 'bg-tok-pink/10 text-tok-pink border border-tok-pink/30' :
            status === 'In Progress' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30' :
                                       'bg-tok-blue/10 text-tok-blue border border-tok-blue/30'
          }`}>
            {status === 'Active' && <span className="inline-block w-1.5 h-1.5 rounded-full bg-tok-pink mr-1 animate-pulse" />}
            {status}
          </span>
        )}
      </div>

      <p className="text-tok-muted text-sm leading-relaxed flex-1">{description}</p>

      <div className="flex flex-wrap gap-1.5">
        {tech.map(t => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>

      <div className="neon-divider" />
      <div className="flex gap-4">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs text-tok-muted hover:text-tok-pink transition-colors duration-200 group/btn">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            Source <span className="group-hover/btn:translate-x-0.5 inline-block transition-transform">→</span>
          </a>
        )}
        {live && (
          <a href={live} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs text-tok-muted hover:text-tok-blue transition-colors duration-200 group/btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            Live Demo <span className="group-hover/btn:translate-x-0.5 inline-block transition-transform">→</span>
          </a>
        )}
      </div>
    </div>
  )
}
