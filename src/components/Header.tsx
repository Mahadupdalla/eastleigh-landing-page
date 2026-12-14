import { useState } from 'react'
import './Header.css'

const links = [
  { href: '#services', label: 'Subjects' },
  { href: '#about', label: 'About' },
  { href: '#hours', label: 'Opening hours' },
  { href: '#contact', label: 'Contact' },
]

function Header() {
  // Only matters on phones: is the menu open or closed?
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-row">
        <a className="brand" href="#top">
          Iftin Tutoring Centre
        </a>

        {/* CSS hides this button from 640px up, where the links fit in a row. */}
        <button
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="menu-icon" aria-hidden="true">
            {menuOpen ? '✕' : '☰'}
          </span>
          Menu
        </button>

        <nav
          id="site-nav"
          className={menuOpen ? 'site-nav site-nav-open' : 'site-nav'}
          aria-label="Main"
        >
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                {/* Close the menu after a tap so it does not cover the page. */}
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
