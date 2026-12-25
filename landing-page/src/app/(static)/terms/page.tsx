import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms — Sanchara",
  description: "Terms for using the Sanchara project site and survey app.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Terms</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-[var(--muted)]">
        <p>
          Sanchara is a research prototype for transport planning. Use the app only
          if you agree to record trips, and only where local law allows location
          logging with consent.
        </p>
        <p>
          Enter trip details that you believe are accurate. Do not use the service to
          track another person without their knowledge.
        </p>
        <p>
          Features described on this site may change. Some items listed under later
          work are not implemented in the current build.
        </p>
      </div>
    </div>
  );
}
