import { Link } from 'react-router-dom'

export default function Footer() {
  const yr = new Date().getFullYear()
  return (
    <footer className="border-t border-tok-border bg-tok-void mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="font-display text-2xl tracking-widest text-tok-white mb-3">
              DINESH<span className="text-tok-pink">.</span>M
            </div>
            <p className="text-tok-muted text-sm leading-relaxed mb-5">
              Cybersecurity & Network Engineering Enthusiast — securing systems from the ground up.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-tok-pink badge-glow" />
              <span className="font-mono text-xs text-tok-pink tracking-widest">ONLINE</span>
            </div>
          </div>

          <div>
            <div className="font-mono text-xs text-tok-muted tracking-widest mb-4 uppercase">Navigation</div>
            <div className="grid grid-cols-2 gap-2">
              {[['/', 'Home'], ['/about', 'About'], ['/skills', 'Skills'], ['/projects', 'Projects'], ['/certifications', 'Certs'], ['/blog', 'Blog'], ['/contact', 'Contact']].map(([p, l]) => (
                <Link key={p} to={p} className="text-tok-muted hover:text-tok-pink font-mono text-xs tracking-wide transition-colors duration-200">
                  › {l}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-xs text-tok-muted tracking-widest mb-4 uppercase">Connect</div>
            <div className="flex flex-col gap-3">
              {[
                { label: 'GitHub',   href: 'https://github.com/dineshm' },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/dineshm' },
                { label: 'Email',    href: 'mailto:dinesh@example.com' },
              ].map(i => (
                <a key={i.label} href={i.href} target="_blank" rel="noopener noreferrer"
                  className="text-tok-muted hover:text-tok-pink font-mono text-xs tracking-wide transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-5 h-px bg-tok-border group-hover:bg-tok-pink group-hover:w-8 transition-all duration-300" />
                  {i.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="neon-divider my-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-mono text-xs text-tok-muted">© {yr} Dinesh M — All rights reserved</span>
          <span className="font-mono text-xs text-tok-muted">
            Built with <span className="text-tok-pink">React</span> + <span className="text-tok-blue">Vite</span> + <span className="text-tok-purple">Tailwind</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
