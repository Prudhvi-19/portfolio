import { Plus } from 'lucide-react';
import { experienceData } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="split">
      <h2>
        Experience<span>.</span>
      </h2>
      {experienceData.map((job) => (
        <div key={job.company}>
          <div className="heading">
            <h3>{job.company}</h3>
            <small>{job.period}</small>
          </div>
          <strong>{job.title}</strong> · {job.location}
          <p>{job.description}</p>
          {job.projects.map((p) => (
            <details key={p.name}>
              <summary>
                {p.name}
                <Plus size={18} />
              </summary>
              <ul>
                {p.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      ))}
    </section>
  );
}
