"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import SectionHeader from "./SectionHeader";
import { Briefcase } from "lucide-react";

export default function Journey() {
  return (
    <section id="journey" className="relative py-32">
      <div className="absolute inset-0 bg-ink-light" />
      <div className="grid-bg absolute inset-0 opacity-50" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeader
          label="Professional Journey"
          title="Two decades of building & delivering"
          description="From compiler design in Japan to leading enterprise aviation programs in the UAE."
        />

        <div className="relative">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-accent/40 via-border to-transparent md:block" />

          <div className="space-y-8">
            {profile.experience.map((job, index) => (
              <motion.article
                key={job.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative md:pl-20"
              >
                <div className="absolute left-6 top-8 hidden h-4 w-4 rounded-full border-2 border-accent bg-ink md:block">
                  <div className="absolute inset-1 rounded-full bg-accent" />
                </div>

                <div className="border-gradient group rounded-2xl bg-ink-card p-6 transition-all duration-300 hover:bg-ink-elevated md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-ink-elevated md:hidden">
                        <Briefcase size={20} className="text-accent" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-white md:text-2xl">
                          {job.role}
                        </h3>
                        <p className="mt-1 font-display text-base font-semibold text-accent">
                          {job.company}
                        </p>
                        <p className="mt-1 text-sm text-slate-dim">
                          {job.period} · {job.location}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-slate-muted">
                      {job.duration}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {job.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-muted"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-lg border border-gold/15 bg-gold/5 px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      Key Achievement
                    </p>
                    <p className="mt-1 text-sm text-slate-muted">
                      {job.achievement}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
