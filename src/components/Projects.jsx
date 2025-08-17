import React from "react";
import { projects } from "../content";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p, idx) => (
          <a key={idx} href={p.link} target="_blank" rel="noreferrer" className="card block hover:-translate-y-1">
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <p className="text-white/70 mt-2">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs">{t}</span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
