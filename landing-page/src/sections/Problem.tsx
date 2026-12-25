export function Problem() {
  return (
    <section id="problem" className="border-b border-[var(--line)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight">The problem</h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">
            Household travel surveys still rely on paper diaries and recall. They are
            slow, expensive, and cover a small share of the population. NATPAC needs
            continuous trip records—origin, time, mode, and destination—so planners can
            reconstruct activity chains and decide where service should improve.
          </p>
        </div>
      </div>
    </section>
  );
}
