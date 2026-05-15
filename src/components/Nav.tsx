import { useEffect, useState } from 'react'

const navLinks = [
  { href: '#about', label: 'O platforme' },
  { href: '#groups', label: 'Pracovné skupiny' },
  { href: '#schedule', label: 'Program' },
  { href: '#people', label: 'Ľudia' },
  { href: '#glossary', label: 'Pojmy' },
  { href: '#contact', label: 'Kontakt' },
]

export default function Nav() {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const sections = navLinks
      .map(l => document.getElementById(l.href.slice(1)))
      .filter(Boolean) as HTMLElement[]

    function onScroll() {
      const y = window.scrollY + 100
      let current = sections[0]
      for (const s of sections) {
        if (s.offsetTop <= y) current = s
      }
      setActiveId(current?.id ?? '')
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="nav" id="nav">
      <div className="nav__inner">
        <a href="#top" className="nav__brand">
          <span className="pip" />
          Platforma
        </a>
        <div className="nav__links">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`nav__link${activeId === href.slice(1) ? ' active' : ''}`}
            >
              {label}
            </a>
          ))}
        </div>
        <a href="#join" className="nav__cta">
          Prihlásiť sa
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </nav>
  )
}
