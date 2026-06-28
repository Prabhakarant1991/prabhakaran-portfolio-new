import React from 'react';
import { education, strengths, certifications } from '../data/resume';
import './About.css';

export default function About() {
  return (
    <section className="about" id="education">
      <div className="about-col">
        <span className="section-eyebrow">Education</span>
        {education.map((ed) => (
          <div className="about-edu" key={ed.degree}>
            <h3 className="about-degree">{ed.degree}</h3>
            <p className="about-school">{ed.school}</p>
            <p className="about-meta">
              {ed.year} · {ed.detail}
            </p>
          </div>
        ))}

        {certifications.length > 0 && (
          <>
            <span className="section-eyebrow about-cert-eyebrow">Certifications</span>
            {certifications.map((cert) => (
              <div className="about-edu" key={cert.name}>
                <h3 className="about-degree">{cert.name}</h3>
                <p className="about-school">{cert.issuer}</p>
                <p className="about-meta">Issued {cert.date}</p>
              </div>
            ))}
          </>
        )}
      </div>

      <div className="about-col">
        <span className="section-eyebrow">Strengths</span>
        <div className="about-tags">
          {strengths.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
