const items = [
  {
    title: "Explicit consent",
    description:
      "Location and notification permissions are explained before they are requested. A traveller can decline and still leave the study.",
  },
  {
    title: "On-device during the trip",
    description:
      "GPS points stay on the phone while a trip is in progress. Sync happens after the trip ends, or when the device is online again.",
  },
  {
    title: "Planner view is aggregated",
    description:
      "The admin dashboard is meant for counts, mode shares, and origin–destination patterns, not for browsing a named person's day.",
  },
];

export function Privacy() {
  return (
    <section id="privacy" className="border-b border-[var(--line)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight">Consent and privacy</h2>
          <p className="mt-3 leading-relaxed text-[var(--muted)]">
            A trip survey is useful only if people trust it. Sanchara asks first, keeps
            records local until sync, and does not sell personal data.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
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
