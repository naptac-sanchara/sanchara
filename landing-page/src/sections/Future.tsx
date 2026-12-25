const items = [
  {
    title: "Privacy pauses",
    description: "Stop recording in a chosen place or for a private trip without leaving the study.",
  },
  {
    title: "Safety alerts",
    description: "A deliberate gesture could share a location with a listed companion.",
  },
  {
    title: "Study retention rules",
    description: "Clearer retention windows and deletion requests once a survey period ends.",
  },
  {
    title: "Richer planner exports",
    description: "Origin–destination tables and mode shares prepared for NATPAC review packs.",
  },
];

export function Future() {
  return (
    <section id="future" className="border-b border-[var(--line)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Later work</h2>
          <p className="mt-3 text-[var(--muted)]">
            These items were scoped after the hackathon build. They are not live product claims.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.title} className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
