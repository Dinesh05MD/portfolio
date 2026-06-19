import { Link } from 'react-router-dom'

export default function BlogCard({ blog }) {
  const { id, title, excerpt, date, category, readTime, tags } = blog
  return (
    <div className="tok-card rounded-xl p-5 flex flex-col gap-4 group">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs px-3 py-1 rounded-full bg-tok-pink/10 border border-tok-pink/25 text-tok-pink tracking-widest">
          {category}
        </span>
        <span className="font-mono text-xs text-tok-muted">{readTime} min</span>
      </div>

      <h3 className="font-display text-lg tracking-wide text-tok-white group-hover:text-tok-pink transition-colors duration-300 leading-tight">
        {title}
      </h3>

      <p className="text-tok-muted text-sm leading-relaxed flex-1">{excerpt}</p>

      {tags && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map(t => <span key={t} className="chip">#{t}</span>)}
        </div>
      )}

      <div className="neon-divider" />
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-tok-muted">{date}</span>
        <Link to={`/blog/${id}`}
          className="btn-outline px-4 py-2 text-xs rounded-lg flex items-center gap-2 group/btn">
          Read More
          <span className="group-hover/btn:translate-x-1 inline-block transition-transform">→</span>
        </Link>
      </div>
    </div>
  )
}
