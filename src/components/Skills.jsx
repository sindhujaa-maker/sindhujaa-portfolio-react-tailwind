import React from "react";
import { skills } from "../content";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Skills</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {skills.map((s, i) => (
          <div key={i} className="card">
            <h3 className="font-semibold mb-2">{s.group}</h3>
            <div className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <span key={item} className="px-3 py-1 rounded-full bg-white/10 text-sm">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
