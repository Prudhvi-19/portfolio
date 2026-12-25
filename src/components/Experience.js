import PaymentTrace from './PaymentTrace';
import { Plus, ArrowDown } from 'lucide-react';
import { experienceData } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience">
      <div className="heading">
        <h2>
          Experience<span>.</span>
        </h2>
        <a className="link" href="#example">
          Try a payment scenario <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
      {experienceData.map((job) => (
        <article className="role split" key={job.period}>
          <div className="position">
            <div className={job.current ? 'period current' : 'period'}>
              {job.period}
            </div>
            <h3>{job.title}</h3>
            <div>
              <strong>{job.company}</strong> · {job.location}
            </div>
            {job.progression && <small>{job.progression}</small>}
            <div className="tags">
              {job.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className="stories">
            <p>{job.description}</p>
            {job.projects.map((project) => (
              <details key={project.name}>
                <summary>
                  {project.name}
                  <Plus size={18} aria-hidden="true" />
                </summary>
                {project.details.map((detail) => (
                  <p key={detail}>{detail}</p>
                ))}
              </details>
            ))}
          </div>
        </article>
      ))}
      <PaymentTrace />
    </section>
  );
}
