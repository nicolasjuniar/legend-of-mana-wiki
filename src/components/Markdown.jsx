import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, Maximize2 } from 'lucide-react'

/** Renders the scraped HTML and turns site-internal links into in-app routes. */
export default function Markdown({ html, className = '' }) {
  const navigate = useNavigate()
  const [zoom, setZoom] = useState(null)

  const handleClick = (event) => {
    const img = event.target.closest('img')
    if (img) {
      setZoom({ src: img.src, alt: img.alt })
      return
    }
    const link = event.target.closest('a')
    if (!link) return
    const href = link.getAttribute('href') || ''
    if (href.startsWith('http') || href.startsWith('mailto:')) {
      event.preventDefault()
      window.open(href, '_blank', 'noopener,noreferrer')
      return
    }
    if (href.startsWith('#/')) {
      event.preventDefault()
      const [path, query] = href.slice(1).split('?')
      navigate(path)
      if (query) {
        const anchor = new URLSearchParams(query).get('a')
        if (anchor) {
          window.setTimeout(() => {
            const el = document.getElementById(anchor.toLowerCase().replace(/[^a-z0-9]+/g, '-'))
            el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }, 120)
        }
      }
    }
  }

  return (
    <>
      <div className={`prose-lom ${className}`} onClick={handleClick} dangerouslySetInnerHTML={{ __html: html || '' }} />
      {zoom && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-6 backdrop-blur-md"
          onClick={() => setZoom(null)}
          role="dialog"
          aria-modal="true"
        >
          <button className="absolute right-6 top-6 rounded-full border border-white/20 bg-black/60 p-2 text-white transition hover:bg-white/10" onClick={() => setZoom(null)} aria-label="Close">
            <X size={22} />
          </button>
          <img src={zoom.src} alt={zoom.alt} className="max-h-[88vh] max-w-[92vw] rounded-xl border border-emerald-300/20 shadow-2xl" onClick={(e) => e.stopPropagation()} />
          <span className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 text-xs text-white/50">
            <Maximize2 size={13} /> {zoom.alt}
          </span>
        </div>
      )}
    </>
  )
}
