import React from 'react';
import { profile } from '../data/resume';
import './Contact.css';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <span className="section-eyebrow">Contact</span>
        <h2 className="contact-title">Let's work together.</h2>
        <p className="contact-sub">
          Open to full stack and backend-leaning roles. Reach out by email, phone, or WhatsApp.
        </p>

        <div className="contact-grid">
          <a className="contact-card" href={`mailto:${profile.email}`}>
            <span className="contact-label">Email</span>
            <span className="contact-value">{profile.email}</span>
          </a>
          <a className="contact-card" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
            <span className="contact-label">Phone</span>
            <span className="contact-value">{profile.phone}</span>
          </a>
          <a className="contact-card" href={profile.whatsapp} target="_blank" rel="noreferrer">
            <span className="contact-label">WhatsApp</span>
            <span className="contact-value">Message me ↗</span>
          </a>
          <a className="contact-card" href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="contact-label">LinkedIn</span>
            <span className="contact-value">{profile.linkedinLabel}</span>
          </a>
          <a className="contact-card" href={profile.github} target="_blank" rel="noreferrer">
            <span className="contact-label">GitHub</span>
            <span className="contact-value">{profile.githubLabel}</span>
          </a>
          <a className="contact-card" href="/resume.pdf" download="Prabhakaran_T_Resume.pdf">
            <span className="contact-label">Resume</span>
            <span className="contact-value">Download PDF ↓</span>
          </a>
        </div>
      </div>

      <footer className="footer">
        <span>{profile.name} · {profile.location}</span>
        <span>Built with React</span>
      </footer>
    </section>
  );
}
