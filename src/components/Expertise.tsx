"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import SectionHeader from "./SectionHeader";
import { Award, Cloud, Cpu, GitBranch, Globe, Layers } from "lucide-react";

const skillIcons = [Layers, Cloud, GitBranch, Cpu, Globe, Award];

export default function Expertise() {
  return (
    <section id="expertise" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          label="Expertise"
          title="Skills forged across industries"
          description="Enterprise program delivery, agile at scale, and emerging AI capabilities."
        />

        <div className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.skills.map((skill, index) => {
            const Icon = skillIcons[index % skillIcons.length];
            return (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group rounded-xl border border-border bg-ink-card p-5 transition-all hover:border-border-accent hover:bg-ink-elevated"
              >
                <Icon
                  size={20}
                  className="mb-3 text-accent transition-transform group-hover:scale-110"
                />
                <p className="text-sm font-medium text-white">{skill}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-gradient glow-gold rounded-2xl bg-ink-card p-8 md:p-10"
        >
          <h3 className="mb-6 font-display text-sm font-semibold uppercase tracking-wider text-gold">
            Certifications
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {profile.certifications.map((cert, index) => (
              <div
                key={cert}
                className="flex items-start gap-3 rounded-xl border border-border bg-ink-elevated/50 p-5"
              >
                <span className="font-display text-2xl font-bold text-gold/30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-medium leading-relaxed text-slate-muted">
                  {cert}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {[
            "Aviation",
            "Defense",
            "Gaming",
            "Retail",
            "Hospitality",
            "Technology",
          ].map((domain) => (
            <span
              key={domain}
              className="rounded-full border border-border px-4 py-2 text-xs font-medium uppercase tracking-wider text-slate-dim transition-colors hover:border-accent/30 hover:text-accent"
            >
              {domain}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
