import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-3 text-[var(--muted)]">
          That address is not part of the Sanchara site.
        </p>
        <Link href="/" className="mt-6 font-medium underline-offset-4 hover:underline">
          Return to the homepage
        </Link>
      </main>
      <Footer />
    </div>
  );
}
