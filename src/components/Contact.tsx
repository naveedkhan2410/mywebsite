"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import SectionHeader from "./SectionHeader";
import { Linkedin, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          label="Contact"
          title="Let's connect"
          description="Open to leadership roles and consulting engagements across the GCC."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-gradient glow-accent mx-auto max-w-3xl rounded-2xl bg-ink-card p-8 text-center md:p-12"
        >
          <p className="font-display text-2xl font-bold text-white md:text-3xl">
            Ready to drive your next transformation?
          </p>
          <p className="mx-auto mt-4 max-w-lg text-slate-muted">
            Whether it&apos;s enterprise program leadership, SAFe coaching, or
            AI-enabled delivery — I&apos;d love to hear from you.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-ink transition-all hover:bg-accent-dim hover:shadow-[0_0_30px_rgba(0,229,192,0.3)] sm:w-auto"
            >
              <Mail size={16} />
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border px-8 py-3.5 text-sm font-medium text-slate-muted transition-all hover:border-border-accent hover:text-accent sm:w-auto"
            >
              <Linkedin size={16} />
              Connect on LinkedIn
            </a>
          </div>

          <p className="mt-8 inline-flex items-center gap-2 text-sm text-slate-dim">
            <MapPin size={14} />
            {profile.location}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
