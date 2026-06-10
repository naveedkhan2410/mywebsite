"use client";

import { motion } from "framer-motion";
import { ArrowDown, MapPin, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-accent/5 blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-gold/5 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-ink-card/60 px-4 py-1.5 text-xs font-medium text-slate-muted backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-glow" />
              Available for opportunities
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-dim">
              <MapPin size={12} />
              {profile.location}
            </span>
          </div>

          <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl lg:text-8xl">
            {profile.name.split(" ")[0]}
            <br />
            <span className="text-gradient">{profile.name.split(" ")[1]}</span>
          </h1>

          <p className="mt-6 max-w-2xl font-display text-xl font-semibold text-white/90 md:text-2xl">
            {profile.title}
          </p>

          <p className="mt-3 max-w-xl text-base text-slate-muted md:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#journey"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:bg-accent-dim hover:shadow-[0_0_30px_rgba(0,229,192,0.3)]"
            >
              View My Journey
              <ArrowDown
                size={16}
                className="transition-transform group-hover:translate-y-0.5"
              />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-slate-muted transition-all hover:border-border-accent hover:text-accent"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-slate-muted transition-all hover:border-border-accent hover:text-accent"
            >
              <Mail size={16} />
              Email
            </a>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-6 border-t border-border pt-10 md:grid-cols-4">
            {[
              { value: `${profile.yearsExperience}+`, label: "Years Experience" },
              { value: "6", label: "Industry Domains" },
              { value: "4", label: "Countries Led From" },
              { value: "4", label: "Industry Awards" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold text-white md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-dim">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="h-10 w-px bg-gradient-to-b from-accent/50 to-transparent" />
      </motion.div>
    </section>
  );
}
