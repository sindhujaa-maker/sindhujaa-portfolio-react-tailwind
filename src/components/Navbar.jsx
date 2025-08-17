import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../content";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-ink/70 border-b border-white/10">
      <nav className="section flex items-center justify-between py-4">
        <a href="#" className="font-semibold tracking-wide">Sindhujaa</a>
        <div className="flex items-center gap-6 text-sm">
          <a href="#about" className="hover:text-accent">About</a>
          <a href="#skills" className="hover:text-accent">Skills</a>
          <a href="#experience" className="hover:text-accent">Experience</a>
          <a href="#projects" className="hover:text-accent">Projects</a>
          <a href="#contact" className="hover:text-accent">Contact</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent"><FaGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent"><FaLinkedin /></a>
        </div>
      </nav>
    </header>
  );
}
