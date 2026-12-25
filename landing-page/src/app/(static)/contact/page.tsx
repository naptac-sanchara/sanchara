import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Sanchara",
  description: "How to reach the Sanchara maintainers about the NATPAC trip survey.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-4 leading-relaxed text-[var(--muted)]">
        Sanchara was built for NATPAC under Smart India Hackathon 2025 problem
        statement 25082. For collaboration, study design, or access questions, open
        an issue on the project repository.
      </p>
      <div className="mt-8 rounded-xl border border-[var(--line)] bg-[var(--card)] p-6">
        <p className="text-sm text-[var(--muted)]">Project source</p>
        <a
          className="mt-2 inline-block font-medium underline-offset-4 hover:underline"
          href="https://github.com/naptac-sanchara/sanchara"
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/naptac-sanchara/sanchara
        </a>
        <p className="mt-6 text-sm leading-relaxed text-[var(--muted)]">
          This site does not run a contact form. A message sent here would have
          nowhere reliable to go, so the repository is the contact path.
        </p>
      </div>
    </div>
  );
}
