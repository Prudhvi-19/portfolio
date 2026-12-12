import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo as me } from '../data/personalInfo';
import Knot from './Knot';

export function Socials() {
  return (
    <div className="social">
      <a href={me.githubUrl} aria-label="GitHub">
        <Github />
      </a>
      <a href={me.linkedinUrl} aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={'mailto:' + me.email} aria-label="Email">
        <Mail />
      </a>
    </div>
  );
}
export default function Hero() {
  return (
    <section id="home">
      <div className="intro">
        <div className="label">Software Engineer</div>
        <h1>
          Prudhvi Sairam
          <br />
          Chundru<span>.</span>
        </h1>
        <p>
          I build payment systems and machine learning tools. At{' '}
          <strong>Oracle</strong>, I spent over three years building software
          for supplier payments.
        </p>
        <div className="actions">
          <a href="#projects" className="pill primary">
            View projects <ArrowDown size={18} />
          </a>
          <Socials />
        </div>
      </div>
      <Knot />
    </section>
  );
}
