import { useEffect, useState } from 'react'

const LINKS = ['About', 'Education', 'Skills', 'Experience', 'Projects']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s))
    return () => spy.disconnect()
  }, [])

  return (
    <header className="nav">
      <a href="#hero" className="logo"><i className="fa-solid fa-terminal" /> imad<span>.dev</span></a>
      <button className="nav-toggle" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <i className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} />
      </button>
      <nav className={open ? 'open' : ''}>
        <ul className="nav-links" onClick={(e) => e.target.tagName === 'A' && setOpen(false)}>
          {LINKS.map((name) => {
            const id = name.toLowerCase()
            return <li key={id}><a href={'#' + id} className={active === id ? 'active' : ''}>{name}</a></li>
          })}
          <li><a href="#footer" className="btn-small">Contact</a></li>
        </ul>
      </nav>
    </header>
  )
}
