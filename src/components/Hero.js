import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo as me } from '../data/personalInfo';
import Knot from './Knot';

export function Socials() {
  return (
    <div className="social">
      <a href={me.githubUrl} aria-label="GitHub" title="GitHub">
        <Github />
      </a>
      <a href={me.linkedinUrl} aria-label="LinkedIn" title="LinkedIn">
        <Linkedin />
      </a>
      <a href={'mailto:' + me.email} aria-label="Email" title={me.email}>
        <Mail />
      </a>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home">
      <div className="intro">
        <div className="label">{me.title} · Bay Area</div>
        <h1>
          Prudhvi Sairam <br />
          Chundru<span>.</span>
        </h1>
        <p>
          At <strong>Oracle</strong>, I build AI agents that investigate payment
          failures and tools that help engineers verify what those agents did.
        </p>
        <div className="actions">
          <a href="#experience" className="pill primary">
            Explore my work <ArrowDown size={18} aria-hidden="true" />
          </a>
          <Socials />
        </div>
      </div>
      <Knot />
    </section>
  );
}
