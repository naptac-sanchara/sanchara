import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy — Sanchara",
  description: "How Sanchara handles trip data, consent, and sync.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Privacy</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-[var(--muted)]">
        <p>
          Sanchara collects trip data only after the traveller is shown why location
          and notification access are needed. A person can decline those permissions.
        </p>
        <p>
          During an active trip, points stay on the phone. They sync to the Sanchara
          API after the trip ends, or when the device is online again.
        </p>
        <p>
          The admin dashboard is intended for aggregated review: user counts, trip
          statistics, and permission totals. It is not a public map of named travellers.
        </p>
        <p>
          Sanchara does not sell personal data. This page describes the hackathon
          build. A live NATPAC study would publish its own retention and deletion rules
          before fieldwork.
        </p>
      </div>
    </div>
  );
}
