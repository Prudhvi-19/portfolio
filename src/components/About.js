import { educationData } from '../data/education';
import { skillsData } from '../data/skills';
import { awardsData } from '../data/awards';

export default function About() {
  return (
    <section id="about" className="split">
      <div>
        <h2>
          About me<span>.</span>
        </h2>
        <p>
          I started out building payment systems in Hyderabad. After my master’s
          at Purdue Fort Wayne, I rejoined Oracle in the Bay Area to work on
          financial software and AI applications.
        </p>
        <p>
          I’m currently studying model serving. I’m interested in what happens
          to latency and memory use when more people send requests at the same
          time.
        </p>
      </div>
      <div className="background">
        <h3 id="skills">Skills</h3>
        {skillsData.map((group) => (
          <div className="entry" key={group.name}>
            <strong>{group.name}</strong>
            <div>{group.skills.join(' · ')}</div>
          </div>
        ))}
        <h3 id="education">Education</h3>
        {educationData.map((school) => (
          <div className="entry" key={school.institution}>
            <strong>{school.institution}</strong>
            <div>
              {school.degree} · {school.year}
            </div>
          </div>
        ))}
        <h3>Recognition</h3>
        {awardsData.map((award) => (
          <div className="entry" key={award.title}>
            <strong>{award.title}</strong>
            <div>
              {award.issuer} · {award.year}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
