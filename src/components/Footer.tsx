import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="font-display text-sm text-slate-dim">
          © {year} {profile.name}. All rights reserved.
        </p>
        <p className="text-xs text-slate-dim">
          Built with Next.js · Program Manager · SAFe · AWS AI
        </p>
      </div>
    </footer>
  );
}
