import { ArrowUpRight, Plus } from 'lucide-react';
import { projectsData, otherProjects } from '../data/projects';
import { personalInfo } from '../data/personalInfo';
import Evaluation from './Evaluation';

function Artwork({ id }) {
  return (
    <svg className={'cover ' + id} viewBox="0 0 360 192" aria-hidden="true">
      {id === 'nlp' &&
        Array.from({ length: 54 }, (_, i) => (
          <path
            key={i}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            d={`M-5 ${85 + i * 1.7} C86 ${170 - i * 4} 90 ${-130 + i * 6} 190 ${77 + i * 1.65} S300 ${200 - i * 4} 370 ${30 + i * 1.85}`}
          />
        ))}
      {id === 'serving' &&
        [48, 24, 0].map((n) => (
          <g
            key={n}
            transform={`translate(180 ${70 + n}) scale(1 .53) rotate(45)`}
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect
              x="-86"
              y="-86"
              width="172"
              height="172"
              rx="13"
              fill={n ? '#9de6cf' : '#eafff6'}
            />
            {Array.from({ length: 15 }, (_, i) => (
              <path
                key={i}
                d={`M-80 ${i * 10 - 70}h160 M${i * 10 - 70} -80v160`}
                opacity=".45"
              />
            ))}
            {!n &&
              Array.from({ length: 14 }, (_, i) => (
                <circle
                  key={i}
                  cx="0"
                  cy="0"
                  r={i * 4 + 4}
                  fill="none"
                  strokeWidth="2"
                />
              ))}
          </g>
        ))}
      {id === 'vision' &&
        Array.from({ length: 34 }, (_, i) => (
          <ellipse
            key={i}
            cx="180"
            cy="96"
            rx="105"
            ry="44"
            transform={`rotate(${i * 5.3} 180 96)`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        ))}
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="heading">
        <h2>
          Selected projects<span>.</span>
        </h2>
        <a className="link" href={personalInfo.githubUrl + '?tab=repositories'}>
          All repositories <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <div className="cards">
        {projectsData.map((project) => (
          <article key={project.id} id={project.id}>
            <Artwork id={project.id} />
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div className="tags">
              {project.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="sources">
              {project.links.map(({ label, url }) => (
                <a
                  className="link"
                  href={url}
                  key={url}
                  aria-label={label + ' for ' + project.title}
                >
                  {label} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
            <details>
              <summary>
                {project.disclosure} <Plus size={18} aria-hidden="true" />
              </summary>
              <p>{project.details}</p>
              {project.note && <p>{project.note}</p>}
              {project.id === 'nlp' && <Evaluation />}
            </details>
          </article>
        ))}
      </div>
      <div className="other-projects">
        <h3>More projects</h3>
        {otherProjects.map(({ title, description, link }) => (
          <details key={title}>
            <summary>
              {title}
              <Plus size={18} aria-hidden="true" />
            </summary>
            <p>{description}</p>
            {link && (
              <a href={link} className="link">
                View on GitHub <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </details>
        ))}
      </div>
    </section>
  );
}
