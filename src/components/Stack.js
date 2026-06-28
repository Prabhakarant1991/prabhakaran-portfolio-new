import React from 'react';
import { skillLayers } from '../data/resume';
import './Stack.css';

export default function Stack() {
  return (
    <section className="stack" id="stack">
      <div className="section-head">
        <span className="section-eyebrow">Skills</span>
        <h2 className="section-title">Tools I build with.</h2>
        <p className="section-desc">
          Grouped by where they sit in the stack, from what the user clicks down to what's running in production.
        </p>
      </div>

      <div className="stack-layers">
        {skillLayers.map((layer) => (
          <div className="stack-layer" key={layer.id}>
            <div className="stack-layer-label">
              <span>{layer.label}</span>
            </div>
            <div className="stack-layer-items">
              {layer.items.map((item) => (
                <span className="stack-chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
