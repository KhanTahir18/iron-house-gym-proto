import { useEffect, useRef, useState } from 'react';
import Button from './Button.jsx';
import { brand, navLinks, enquireLink } from '../content.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="header">
      <a className="header__brand" href="#top" onClick={close}>
        {brand}
      </a>
      <button
        ref={toggleRef}
        type="button"
        className="header__toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2">
          <path d={open ? 'M4 4l14 14M18 4L4 18' : 'M2 6h18M2 11h18M2 16h18'} />
        </svg>
      </button>
      <nav id="site-menu" className={`header__menu ${open ? 'is-open' : ''}`} aria-label="Main">
        <ul className="header__links">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} onClick={close}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <Button href={enquireLink.href} className="header__cta" onClick={close}>
          {enquireLink.label}
        </Button>
      </nav>
    </header>
  );
}
