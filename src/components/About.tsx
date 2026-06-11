import { profile } from "@/data/profile";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          label="About Me"
          title="Driving enterprise transformation with precision"
          description="Two decades at the intersection of technology, delivery, and leadership."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="animate-fade-in lg:col-span-3">
            <div className="border-gradient glow-accent rounded-2xl bg-ink-card p-8 md:p-10">
              <p className="text-lg leading-relaxed text-slate-muted md:text-xl">
                {profile.summary}
              </p>
              <div className="mt-8 flex items-start gap-3 rounded-xl border border-gold/20 bg-gold/5 p-4">
                <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-gold" />
                <p className="text-sm font-medium text-gold">{profile.openTo}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="animate-fade-in rounded-2xl border border-border bg-ink-card p-6" style={{ animationDelay: "0.1s" }}>
              <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-accent">
                Education
              </h3>
              <p className="font-display text-lg font-bold text-white">
                {profile.education.school}
              </p>
              <p className="mt-1 text-sm text-slate-muted">
                {profile.education.degree}
              </p>
              <p className="mt-1 text-xs text-slate-dim">
                {profile.education.years}
              </p>
            </div>

            <div className="animate-fade-in rounded-2xl border border-border bg-ink-card p-6" style={{ animationDelay: "0.15s" }}>
              <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-accent">
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-border px-3 py-1 text-xs font-medium text-slate-muted"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="animate-fade-in rounded-2xl border border-border bg-ink-card p-6" style={{ animationDelay: "0.2s" }}>
              <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-gold">
                Recognition
              </h3>
              <ul className="space-y-3">
                {profile.awards.map((award) => (
                  <li key={award.name} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <div>
                      <p className="text-sm font-medium text-white">
                        {award.name}
                      </p>
                      <p className="text-xs text-slate-dim">{award.org}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
