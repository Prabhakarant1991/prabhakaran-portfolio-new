import React, { useState } from 'react';
import { experience } from '../data/resume';
import './Experience.css';

function ProjectBlock({ project }) {
  const [expanded, setExpanded] = useState(false);
  const visiblePoints = expanded ? project.points : project.points.slice(0, 2);

  return (
    <div className="project">
      <div className="project-head">
        <h4>{project.name}</h4>
      </div>
      <p className="project-desc">{project.description}</p>
      <ul className="project-points">
        {visiblePoints.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      {project.points.length > 2 && (
        <button className="project-toggle" onClick={() => setExpanded((v) => !v)}>
          {expanded ? 'Show less' : `+${project.points.length - 2} more`}
        </button>
      )}
      <div className="project-stack">
        {project.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      {project.projectUrl && (
        <a className="project-link" href={project.projectUrl} target="_blank" rel="noreferrer">
          View Project ↗
        </a>
      )}
    </div>
  );
}

function ExperienceCard({ job }) {
  return (
    <article className={`job-card ${job.status}`}>
      <div className="job-rail" aria-hidden="true" />
      <div className="job-body">
        <div className="job-meta">
          <span className={`job-status-pill ${job.status}`}>
            {job.status === 'active' ? '● ACTIVE' : '✓ RESOLVED'}
          </span>
          <span className="job-duration">
            {job.start} — {job.end}
          </span>
        </div>
        <h3 className="job-title">
          {job.title} <span className="job-at">@ {job.company}</span>
        </h3>
        <span className="job-place">{job.place}</span>

        <div className="job-projects">
          {job.projects.map((p) => (
            <ProjectBlock project={p} key={p.name} />
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="section-head">
        <span className="section-eyebrow">Experience</span>
        <h2 className="section-title">Where I've worked.</h2>
        <p className="section-desc">
          Five roles, most recent first — from enterprise systems administration to full stack development.
        </p>
      </div>

      <div className="job-list">
        {experience.map((job) => (
          <ExperienceCard job={job} key={job.id} />
        ))}
      </div>
    </section>
  );
}
