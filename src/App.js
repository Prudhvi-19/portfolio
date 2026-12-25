import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import About from './components/About';
import Contact from './components/Contact';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from './data/personalInfo';

export default function App() {
  return (
    <>
      <a className="skip" href="#experience">
        Skip to experience
      </a>
      <Navbar />
      <main className="wrap">
        <Hero />
        <Experience />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="wrap">
        <span>{personalInfo.name}</span>
        <a className="link" href="#home">
          Back to top <ArrowUp size={16} aria-hidden="true" />
        </a>
      </footer>
    </>
  );
}
