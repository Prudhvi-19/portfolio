import { educationData } from '../data/education';
import { skillsData } from '../data/skills';
import { awardsData } from '../data/awards';

export default function About() {
  return (
    <section id="about" className="split">
      <h2>
        About me<span>.</span>
      </h2>
      <div>
        <p>
          At Oracle, I spent over three years working on the software behind
          supplier payments. My projects at Purdue Fort Wayne took me from
          classroom attendance tools to natural language processing.
        </p>
        <h3 id="education">Education</h3>
        {educationData.map((e) => (
          <div className="entry" key={e.institution}>
            <strong>{e.institution}</strong>
            <br />
            {e.degree}
            <br />
            <small>{e.period}</small>
          </div>
        ))}
        <h3 id="skills">Skills</h3>
        {skillsData.map((s) => (
          <div key={s.name} className="entry">
            <strong>{s.name}</strong>
            <br />
            {s.skills.join(' · ')}
          </div>
        ))}
        <h3>Recognition</h3>
        {awardsData.map((a) => (
          <div key={a.title} className="entry">
            <strong>{a.title}</strong>
            <br />
            {a.issuer} · {a.year}
            <p>{a.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
