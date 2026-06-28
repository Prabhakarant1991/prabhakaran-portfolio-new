import React, { useState } from 'react';
import './Nav.css';

const LINKS = [
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#stack', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <a className="nav-mark" href="#top" aria-label="Back to top">
        <span className="nav-dot" aria-hidden="true" />
        PT
      </a>

      <nav className="nav-links" aria-label="Primary">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>

      <a className="nav-resume" href="/resume.pdf" download="Prabhakaran_T_Resume.pdf">
        Resume <span aria-hidden="true">↓</span>
      </a>

      <button
        className="nav-toggle"
        aria-expanded={open}
        aria-label="Toggle menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>

      {open && (
        <div className="nav-mobile" role="menu">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="/resume.pdf" download="Prabhakaran_T_Resume.pdf" onClick={() => setOpen(false)}>
            Resume ↓
          </a>
        </div>
      )}
    </header>
  );
}
