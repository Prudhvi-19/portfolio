import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const links = ['Home', 'Projects', 'Experience', 'About', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Home');
  useEffect(() => {
    function update() {
      const current = links.filter(
        (name) =>
          document.getElementById(name.toLowerCase()).getBoundingClientRect()
            .top <= 145,
      );
      setActive(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
          ? 'Contact'
          : current.pop() || 'Home',
      );
    }
    update();
    window.addEventListener('scroll', update);
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a
          href="#home"
          className="logo"
          aria-label="Prudhvi Sairam Chundru, home"
          onClick={() => setOpen(false)}
        >
          PC<span>.</span>
        </a>
        <nav className={open ? 'open' : ''}>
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
        >
          Resume <ArrowUpRight size={17} />
        </a>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
