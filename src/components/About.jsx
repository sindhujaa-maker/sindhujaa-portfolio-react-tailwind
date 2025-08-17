import React from "react";
import { about } from "../content";

export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">About Me</h2>
      <p className="text-white/80 leading-relaxed">{about.summary}</p>
    </section>
  );
}
