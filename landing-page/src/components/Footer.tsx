"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ApiStatus = "unconfigured" | "checking" | "reachable" | "unreachable";

function apiBaseUrl(): string | null {
  const value = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!value) return null;
  return value.replace(/\/+$/, "");
}

export function Footer() {
  const [status, setStatus] = useState<ApiStatus>(() =>
    apiBaseUrl() ? "checking" : "unconfigured",
  );

  useEffect(() => {
    const base = apiBaseUrl();
    if (!base) {
      setStatus("unconfigured");
      return;
    }

    const controller = new AbortController();
    fetch(`${base}/api/health`, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          setStatus("unreachable");
          return;
        }
        const data = (await res.json()) as { success?: boolean };
        setStatus(data.success === true ? "reachable" : "unreachable");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("unreachable");
      });

    return () => controller.abort();
  }, []);

  const statusLabel = {
    unconfigured: "API URL is not configured",
    checking: "Checking API status",
    reachable: "API is reachable",
    unreachable: "API is unreachable",
  }[status];

  const statusDot = {
    unconfigured: "bg-amber-500",
    checking: "bg-stone-400",
    reachable: "bg-emerald-600",
    unreachable: "bg-red-600",
  }[status];

  return (
    <footer className="border-t border-[var(--line)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 text-sm text-[var(--muted)] sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <span className={`h-2.5 w-2.5 rounded-full ${statusDot}`} aria-hidden />
          <span>{statusLabel}</span>
        </div>
        <p>
          © {new Date().getFullYear()} Sanchara. Built for NATPAC, Smart India Hackathon 2025.
        </p>
        <nav className="flex flex-wrap items-center gap-4" aria-label="Footer">
          <Link className="hover:text-[var(--foreground)]" href="/privacy">
            Privacy
          </Link>
          <Link className="hover:text-[var(--foreground)]" href="/terms">
            Terms
          </Link>
          <Link className="hover:text-[var(--foreground)]" href="/contact">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
