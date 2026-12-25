const steps = [
  {
    title: "Sign up and consent",
    description:
      "The traveller creates an account with email verification, or continues as a guest, then reviews the location and notification permissions before any trip is stored.",
  },
  {
    title: "Detect or start a trip",
    description:
      "The app can notice movement beyond about 200 metres and ask the traveller to confirm. A trip can also be started by hand.",
  },
  {
    title: "Confirm the details",
    description:
      "Companions, mode, and start and end points are confirmed before the record is treated as complete.",
  },
  {
    title: "Sync for planning",
    description:
      "Points are stored on the phone during the trip and sent to the API when the device is back online.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="border-b border-[var(--line)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">How it works</h2>
          <p className="mt-3 text-[var(--muted)]">
            From consent to a verified trip chain, without asking the traveller to keep a paper diary.
          </p>
        </div>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6"
            >
              <p className="text-sm font-medium text-[var(--accent)]">Step {index + 1}</p>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
