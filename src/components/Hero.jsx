import React from "react";
import { motion } from "framer-motion";
import { profile } from "../content";

export default function Hero() {
  return (
    <section className="section text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-extrabold tracking-tight"
      >
        {profile.name}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mt-4 text-lg md:text-2xl text-white/80"
      >
        {profile.role}
      </motion.p>
      <div className="mt-8 flex gap-4 justify-center">
        <a href="#projects" className="px-5 py-3 rounded-xl bg-accent text-white hover:opacity-90">View Projects</a>
        <a href={profile.resumeUrl} className="px-5 py-3 rounded-xl border border-white/20 hover:bg-white/10">Download Resume</a>
      </div>
    </section>
  );
}
