"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import SectionHeader from "./SectionHeader";
import { ArrowUpRight, Lock } from "lucide-react";

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-32">
      <div className="absolute inset-0 bg-ink-light" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeader
          label="Portfolio"
          title="Work & case studies"
          description="A curated collection of programs, products, and transformations — launching soon."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {profile.portfolio.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-ink-card"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-gold/5 opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="relative p-8">
                <div className="mb-6 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-ink-elevated px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-dim">
                    <Lock size={10} />
                    Coming Soon
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-slate-dim transition-all group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>

                <h3 className="font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                  {item.description}
                </p>

                <div className="mt-6 h-px w-full bg-border" />
                <p className="mt-4 text-xs text-slate-dim">
                  Portfolio link will be available here
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center text-sm text-slate-dim"
        >
          Interested in detailed case studies?{" "}
          <a href="#contact" className="text-accent underline-offset-4 hover:underline">
            Reach out directly
          </a>
        </motion.p>
      </div>
    </section>
  );
}
