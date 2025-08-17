import React from "react";
import { profile } from "../content";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Get in touch</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card">
          <div className="text-white/60 text-sm">Email</div>
          <a href={`mailto:${profile.email}`} className="text-lg">{profile.email}</a>
        </div>
        <div className="card">
          <div className="text-white/60 text-sm">LinkedIn</div>
          <a className="text-lg text-accent" target="_blank" rel="noreferrer" href={profile.linkedin}>View profile</a>
        </div>
        <div className="card">
          <div className="text-white/60 text-sm">GitHub</div>
          <a className="text-lg text-accent" target="_blank" rel="noreferrer" href={profile.github}>View repositories</a>
        </div>
      </div>
    </section>
  );
}
