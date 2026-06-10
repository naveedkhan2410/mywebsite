"use client";

const items = [
  "Program Management",
  "SAFe",
  "Digital Transformation",
  "AWS AI",
  "Agile at Scale",
  "Aviation",
  "Enterprise Delivery",
  "n8n",
  "DevOps",
  "Leadership",
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-border bg-ink-light py-4">
      <div className="flex animate-marquee gap-8 whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-8 text-xs font-medium uppercase tracking-[0.15em] text-slate-dim"
          >
            {item}
            <span className="text-accent/40">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
