const items = [
  {
    title: "City-wide patterns",
    description: "Trip counts, average distance and duration, and origin–destination samples for planning reviews.",
  },
  {
    title: "Consent records",
    description: "Permission grants and refusals are logged so a study can show what travellers agreed to.",
  },
  {
    title: "Role-based access",
    description: "Admins sign in to the dashboard. A super admin can create further admin accounts.",
  },
];

export function Admin() {
  return (
    <section id="admin" className="border-b border-[var(--line)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Admin dashboard</h2>
          <p className="mt-3 text-[var(--muted)]">
            Planners sign in to review registered users, guest visits, and trip analytics.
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
