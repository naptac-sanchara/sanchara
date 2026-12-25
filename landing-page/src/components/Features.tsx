const features = [
  {
    title: "Passive trip detection",
    description:
      "Movement beyond about 200 metres can prompt a confirmation, so short walks and real trips are less likely to be missed.",
  },
  {
    title: "Mode from the trip itself",
    description:
      "Speed, distance, and timestamps help distinguish walking from vehicle travel. The traveller still confirms the mode.",
  },
  {
    title: "Companions and purpose",
    description:
      "A trip record can include who travelled together, why the trip was made, and the confirmed origin and destination.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-b border-[var(--line)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Built for travel data collection</h2>
          <p className="mt-3 text-[var(--muted)]">
            Accurate trip logs for planning, with the traveller confirming what the phone inferred.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6"
            >
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
