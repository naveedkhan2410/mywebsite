export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink">
      <div className="text-center">
        <div className="mx-auto mb-6 h-10 w-10 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        <p className="font-display text-lg font-semibold text-white">Loading</p>
        <p className="mt-2 text-sm text-slate-dim">
          First compile may take up to a minute…
        </p>
      </div>
    </div>
  );
}
