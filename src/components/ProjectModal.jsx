import { useEffect } from 'react'

export default function ProjectModal({ project, index, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.classList.add('is-locked')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [project, onClose])

  if (!project) return null

  const meta = [
    ['Type', project.type],
    ['Status', project.status],
    project.context && ['Company', project.context.replace('Built at ', '')],
    project.period && ['Period', project.period],
  ].filter(Boolean)

  return (
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      <div className="modal__panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="btn modal__close" onClick={onClose}>Close ✕</button>
        <p className="mono muted">0{index + 1} — {project.type}</p>
        <h3>{project.name}</h3>

        <dl className="modal__meta">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt className="mono">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        {project.image && (
          <div className="shot"><img src={project.image} alt={`${project.name} homepage, scrolling preview`} onLoad={(e) => e.currentTarget.style.setProperty('--dur', `${Math.round((e.currentTarget.naturalHeight / e.currentTarget.naturalWidth) * 9)}s`)} /></div>
        )}

        <p className="project__desc" style={{ maxWidth: 'none' }}>{project.description}</p>

        {project.contributions && (
          <>
            <h4 className="mono">What I built</h4>
            <ul className="row__list" style={{ marginTop: 0 }}>
              {project.contributions.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </>
        )}

        <h4 className="mono">Highlights</h4>
        <ul className="row__list" style={{ marginTop: 0 }}>
          {project.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>

        {project.stack.length > 0 && (
          <>
            <h4 className="mono">Stack</h4>
            <div className="chips" style={{ marginTop: 0 }}>
              {project.stack.map((t) => <span key={t} className="chip mono">{t}</span>)}
            </div>
          </>
        )}

        {(project.live || project.repo) && (
          <div className="links">
            {project.live && <a className="xl" href={project.live} target="_blank" rel="noreferrer">Live demo <span className="arr">↗</span></a>}
            {project.repo && <a className="xl" href={project.repo} target="_blank" rel="noreferrer">GitHub <span className="arr">↗</span></a>}
          </div>
        )}
      </div>
    </div>
  )
}
