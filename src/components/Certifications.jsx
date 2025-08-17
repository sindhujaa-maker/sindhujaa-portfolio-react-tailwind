import React from "react";
import { certifications } from "../content";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Certifications</h2>
      <ul className="grid md:grid-cols-2 gap-3">
        {certifications.map((c, i) => (
          <li key={i} className="card">{c}</li>
        ))}
      </ul>
    </section>
  );
}
