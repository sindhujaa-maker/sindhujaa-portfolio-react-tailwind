import React from "react";
import { experiences } from "../content";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Experience</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {experiences.map((e, idx) => (
          <div key={idx} className="card">
            <h3 className="text-lg font-semibold">{e.title} — <span className="text-accent">{e.company}</span></h3>
            <p className="text-sm text-white/60">{e.period}</p>
            <p className="mt-2 text-white/80">{e.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
