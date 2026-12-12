import { ArrowUpRight, Plus } from 'lucide-react';
import { projectsData } from '../data/projects';
import { personalInfo } from '../data/personalInfo';

function Artwork({ index }) {
  return (
    <svg
      className={'cover art' + index}
      viewBox="0 0 360 192"
      aria-hidden="true"
    >
      {index === 0 &&
        Array.from({ length: 54 }, (_, i) => (
          <path
            key={i}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            d={`M-5 ${85 + i * 1.7} C86 ${170 - i * 4} 90 ${-130 + i * 6} 190 ${77 + i * 1.65} S300 ${200 - i * 4} 370 ${30 + i * 1.85}`}
          />
        ))}
      {index === 1 &&
        [44, 22, 0].map((n) => (
          <g
            key={n}
            transform={`translate(180 ${76 + n}) scale(1 .56) rotate(45)`}
          >
            <rect
              x="-84"
              y="-84"
              width="168"
              height="168"
              rx="14"
              fill={n ? '#84dec9' : '#eefff9'}
              stroke="currentColor"
              strokeWidth="2"
            />
            {!n &&
              Array.from({ length: 289 }, (_, i) => {
                const x = i % 17,
                  y = Math.floor(i / 17);
                const ring = Math.min(
                  ...[
                    [2, 2],
                    [14, 2],
                    [2, 14],
                  ].map(([a, b]) => Math.max(Math.abs(x - a), Math.abs(y - b))),
                );
                return (
                  (ring <= 3 ? ring === 2 || !ring : Math.sin(i * i) > 0) && (
                    <rect
                      key={i}
                      x={8 * x - 68}
                      y={8 * y - 68}
                      width="8.3"
                      height="8.3"
                      fill="currentColor"
                    />
                  )
                );
              })}
          </g>
        ))}
      {index === 2 &&
        Array.from({ length: 34 }, (_, i) => (
          <ellipse
            key={i}
            cx="180"
            cy="96"
            rx="105"
            ry="44"
            transform={`rotate(${i * 5.3} 180 96) scale(1)`}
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
          All repositories <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="cards">
        {projectsData.map((p, i) => (
          <article key={p.title}>
            <Artwork index={i} />
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <div className="tags">
              {p.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <details>
              <summary>
                Project details <Plus size={18} />
              </summary>
              <ul>
                {p.description.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              {p.link && (
                <a className="link" href={p.link}>
                  {i === 0 ? 'Try the demo' : 'View source'}{' '}
                  <ArrowUpRight size={16} />
                </a>
              )}
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
