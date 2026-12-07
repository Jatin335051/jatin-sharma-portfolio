import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolioData'

const menuLinks = [
  ['Work', '#work'],
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const firstLink = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    if (!open) return
    const t = setTimeout(() => firstLink.current?.focus({ preventScroll: true }), 500)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <a href="#home" className="nav__brand" onClick={close} aria-label="Jatin Sharma, back to top">
          Jatin<sup>®</sup>
        </a>
        <div className="nav__right">
          <nav className="nav__links" aria-label="Primary">
            <a className="link" href="#work">Work</a>
            <a className="link" href="#about">About</a>
            <a className="link" href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
            <a className="link" href="#contact">Contact</a>
          </nav>
          <button
            type="button"
            className="burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="menu" className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <ul>
          {menuLinks.map(([label, href], i) => (
            <li key={href} className="menu__item">
              <a href={href} onClick={close} style={{ '--i': i }} ref={i === 0 ? firstLink : null} tabIndex={open ? 0 : -1}>
                <span className="mono">0{i + 1}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu__foot mono">
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>{profile.email}</a>
          <span>
            <a href={profile.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>GitHub</a>{' / '}
            <a href={profile.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>LinkedIn</a>{' / '}
            <a href={profile.resume} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>Résumé</a>
          </span>
          <span>Jaipur, India</span>
        </div>
      </div>
    </>
  )
}
