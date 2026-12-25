export function ConfigMissing() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f1ea] px-4">
      <div className="w-full max-w-lg rounded-xl border border-stone-300 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-teal-800">Sanchara admin</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">API URL is not configured</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          This dashboard needs <code className="rounded bg-slate-100 px-1">VITE_API_BASE_URL</code>.
          Set it to the Sanchara API origin in the Vercel project environment, then redeploy.
          The site will not guess a default host.
        </p>
      </div>
    </div>
  );
}
