import React from 'react';
import { profile } from '../data/resume';
import portrait from '../assets/portrait.png';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <p className="hero-greeting">Hi, I'm {profile.name}</p>

        <h1 className="hero-title">
          {profile.role} with <span className="grad-text">11+ years</span> of impact
        </h1>

        <p className="hero-sub">{profile.summary}</p>

        <div className="hero-contact-row">
          <a className="hero-icon-btn" href={`mailto:${profile.email}`} aria-label="Email">
            ✉
          </a>
          <a className="hero-icon-btn" href={`tel:${profile.phone.replace(/\s/g, '')}`} aria-label="Call">
            ☎
          </a>
          <a className="hero-icon-btn whatsapp" href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            ⌾
          </a>
          <a className="hero-icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            in
          </a>
          <a className="hero-icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            ⌥
          </a>
        </div>

        <div className="hero-actions">
          <a className="hero-cta-ghost" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
            ☎ {profile.phone}
          </a>
          <a className="hero-cta-whatsapp" href={profile.whatsapp} target="_blank" rel="noreferrer">
            Message me on WhatsApp
          </a>
        </div>

        <p className="hero-location">📍 {profile.location}</p>
      </div>

      <div className="hero-photo-wrap">
        <img className="hero-photo" src={portrait} alt={profile.name} />
      </div>
    </section>
  );
}
