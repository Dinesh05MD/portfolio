import { useParams, Link, useNavigate } from 'react-router-dom'
import { blogs } from '../data/blogs'

function render(content) {
  const lines = content.trim().split('\n')
  const out = []; let i = 0
  while (i < lines.length) {
    const l = lines[i].trim()
    if (l.startsWith('## ')) {
      out.push(<h2 key={i} className="font-display text-2xl text-tok-white mt-8 mb-4 tracking-wide border-l-2 border-tok-pink pl-4">{l.slice(3)}</h2>)
    } else if (l.startsWith('### ')) {
      out.push(<h3 key={i} className="font-display text-lg text-tok-blue mt-6 mb-3 tracking-wide">{l.slice(4)}</h3>)
    } else if (l.startsWith('```')) {
      const lang = l.slice(3).trim(); i++
      const code = []
      while (i < lines.length && !lines[i].trim().startsWith('```')) { code.push(lines[i]); i++ }
      out.push(
        <div key={i} className="my-4 rounded-xl overflow-hidden border border-tok-border">
          {lang && <div className="bg-tok-void px-4 py-2 border-b border-tok-border font-mono text-xs text-tok-pink">{lang}</div>}
          <pre className="bg-tok-panel p-4 overflow-x-auto"><code className="font-mono text-xs text-tok-teal leading-relaxed">{code.join('\n')}</code></pre>
        </div>
      )
    } else if (l.startsWith('- ')) {
      const parts = l.slice(2).split('**')
      out.push(<li key={i} className="text-tok-muted text-sm leading-relaxed ml-5 mb-1 list-disc">{parts.map((p,pi) => pi%2===1 ? <strong key={pi} className="text-tok-white">{p}</strong> : p)}</li>)
    } else if (/^\d+\./.test(l)) {
      out.push(<li key={i} className="text-tok-muted text-sm leading-relaxed ml-5 mb-1 list-decimal">{l.replace(/^\d+\.\s*/,'')}</li>)
    } else if (l.length > 0) {
      const html = l.replace(/\*\*(.*?)\*\*/g,'<strong class="text-tok-white font-semibold">$1</strong>').replace(/`(.*?)`/g,'<code class="font-mono text-xs text-tok-teal bg-tok-panel px-1.5 py-0.5 rounded border border-tok-border">$1</code>')
      out.push(<p key={i} className="text-tok-muted text-sm sm:text-base leading-relaxed mb-3" dangerouslySetInnerHTML={{__html:html}} />)
    }
    i++
  }
  return out
}

export default function BlogPost() {
  const { id } = useParams()
  const nav = useNavigate()
  const blog = blogs.find(b => b.id === parseInt(id))
  if (!blog) return (
    <div className="min-h-screen pt-24 flex items-center justify-center">
      <div className="text-center">
        <div className="font-mono text-tok-pink text-sm mb-4">// 404 — POST NOT FOUND</div>
        <Link to="/blog" className="btn-outline px-6 py-3 rounded-xl text-sm">← Back to Blog</Link>
      </div>
    </div>
  )
  const others = blogs.filter(b => b.id !== blog.id).slice(0, 2)

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 relative">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-1/4 -left-40 w-72 h-72 rounded-full bg-tok-purple/15 blur-[100px]" />
      </div>
      <div className="max-w-3xl mx-auto relative z-10 page-enter">
        <button onClick={() => nav('/blog')}
          className="flex items-center gap-2 font-mono text-xs text-tok-muted hover:text-tok-pink transition-colors duration-200 mb-8 group">
          <span className="group-hover:-translate-x-1 transition-transform duration-200">←</span> Back to Blog
        </button>

        <div className="tok-card rounded-2xl p-6 sm:p-8 mb-6">
          <div className="h-0.5 bg-gradient-to-r from-tok-pink via-tok-purple to-tok-blue -mx-8 -mt-8 mb-6 rounded-t-2xl" />
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs px-3 py-1 rounded-full bg-tok-pink/10 border border-tok-pink/25 text-tok-pink">{blog.category}</span>
            <span className="font-mono text-xs text-tok-muted">{blog.readTime} min</span>
            <span className="font-mono text-xs text-tok-muted ml-auto">{blog.date}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-tok-white tracking-wide leading-tight mb-4">{blog.title}</h1>
          <p className="text-tok-muted leading-relaxed mb-4">{blog.excerpt}</p>
          {blog.tags && (
            <div className="flex flex-wrap gap-2 pt-4 border-t border-tok-border">
              {blog.tags.map(t => <span key={t} className="chip">#{t}</span>)}
            </div>
          )}
        </div>

        <div className="tok-card rounded-2xl p-6 sm:p-8 mb-8">
          <div className="font-mono text-xs text-tok-pink mb-6 flex items-center gap-2">
            <span className="w-3 h-px bg-tok-pink" /> ARTICLE
          </div>
          {render(blog.content)}
        </div>

        {others.length > 0 && (
          <div>
            <div className="font-mono text-xs text-tok-muted mb-5">// RELATED POSTS</div>
            <div className="grid sm:grid-cols-2 gap-4">
              {others.map(o => (
                <Link key={o.id} to={`/blog/${o.id}`} className="tok-card rounded-xl p-4 block group">
                  <span className="font-mono text-xs text-tok-pink">{o.category}</span>
                  <h3 className="font-display text-sm text-tok-white group-hover:text-tok-pink transition-colors mt-2 leading-snug tracking-wide">{o.title}</h3>
                  <div className="flex justify-between mt-3 font-mono text-xs text-tok-muted">
                    <span>{o.date}</span>
                    <span className="group-hover:text-tok-pink transition-colors">Read →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
