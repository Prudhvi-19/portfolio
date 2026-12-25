import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const links = ['Home', 'Experience', 'Projects', 'About', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Home');
  const menu = useRef(null);
  const header = useRef(null);
  useEffect(() => {
    const sections = links.map((name) =>
      document.getElementById(name.toLowerCase()),
    );
    function update() {
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const visible = sections.filter(
        (section) => section.getBoundingClientRect().top <= 145,
      );
      setActive(atEnd ? 'Contact' : links[Math.max(0, visible.length - 1)]);
    }
    function closeOutside(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      document.removeEventListener('pointerdown', closeOutside);
    };
  }, []);
  return (
    <header
      ref={header}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          setOpen(false);
          menu.current.focus();
        }
      }}
    >
      <div className="wrap bar">
        <a
          href="#home"
          className="logo"
          aria-label={'PC. ' + personalInfo.name + ', home'}
          onClick={() => setOpen(false)}
        >
          PC<span>.</span>
        </a>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-controls="site-links"
          ref={menu}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-links" aria-label="Main" className={open ? 'open' : ''}>
          {links.map((name) => (
            <a
              key={name}
              href={'#' + name.toLowerCase()}
              aria-current={name === active ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <a
          className="resume pill"
          href={personalInfo.resumeFile}
          target="_blank"
          rel="noreferrer"
          aria-label="Resume (PDF, opens in a new tab)"
          onClick={() => setOpen(false)}
        >
          Resume <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
