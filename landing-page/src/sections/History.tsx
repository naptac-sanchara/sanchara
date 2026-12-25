export function History() {
  return (
    <section id="history" className="border-b border-[var(--line)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Trip history</h2>
          <p className="mt-3 text-[var(--muted)]">
            After sync, a completed trip keeps its map, distance, duration, modes, and companions.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6">
            <h3 className="font-semibold">Trip chains</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Consecutive trips can be read as a chain, including the change from one mode to the next.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6">
            <h3 className="font-semibold">Trip statistics</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Distance, duration, and pace are stored with the confirmed mode so planners can review the record later.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
