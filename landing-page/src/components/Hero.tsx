import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="border-b border-[var(--line)]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
            NATPAC · Problem statement 25082
          </p>
          <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Consent-first trip surveys for transport planning
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
            Sanchara records origin, time, mode, destination, and companions after the
            traveller agrees to take part. Trips stay on the phone until they can sync.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#how"
              className="inline-flex h-11 items-center justify-center rounded-md bg-[var(--foreground)] px-5 text-sm font-medium text-[var(--background)]"
            >
              See how a trip is recorded
            </Link>
            <Link
              href="/#privacy"
              className="inline-flex h-11 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--card)] px-5 text-sm font-medium"
            >
              Read the consent model
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 shadow-[0_20px_50px_-32px_rgba(18,32,46,0.45)]">
          <Image
            src="/hero-illustration.svg"
            alt="Illustration of a phone recording a trip between two places"
            width={800}
            height={600}
            className="h-auto w-full"
            priority
          />
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-[var(--accent-soft)] px-3 py-2">
              <dt className="text-[var(--muted)]">Recorded fields</dt>
              <dd className="font-medium">Origin, mode, destination</dd>
            </div>
            <div className="rounded-lg bg-[var(--accent-soft)] px-3 py-2">
              <dt className="text-[var(--muted)]">Sync</dt>
              <dd className="font-medium">After the trip, when online</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
