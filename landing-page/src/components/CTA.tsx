import Link from "next/link";

export function CTA() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] px-6 py-10 sm:px-10">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Questions about the survey or the data model
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--muted)]">
            Sanchara is a Smart India Hackathon 2025 build for NATPAC. Write to the
            maintainers if you need the study design, the admin dashboard, or the source.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-md bg-[var(--foreground)] px-5 text-sm font-medium text-[var(--background)]"
            >
              Contact the team
            </Link>
            <a
              href="https://github.com/naptac-sanchara/sanchara"
              className="inline-flex h-11 items-center justify-center rounded-md border border-[var(--line)] px-5 text-sm font-medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              View the source
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
