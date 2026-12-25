import { useEffect, useState } from "react";
import { AdminApi, apiErrorMessage } from "../lib/api";
import { EmptyState, ErrorBanner, LoadingRows, PageHeader } from "../ui/states";

type Visit = {
  visitId: string;
  ipAddress: string;
  visitTime: string;
  platform?: string | null;
};

export default function Guests() {
  const [loading, setLoading] = useState(true);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const fetchPage = async (p = 1) => {
    setLoading(true);
    setError(null);
    try {
      const res = await AdminApi.listGuests(p, limit);
      const items = (res.data.items ?? []).map((it) => ({
        visitId: String(it.id),
        ipAddress: it.ip_address || "—",
        visitTime: it.created_at,
        platform: it.platform,
      }));
      setVisits(items);
      setTotal(res.data.total ?? 0);
      setPage(p);
    } catch (err) {
      setError(apiErrorMessage(err, "Guest visits could not be loaded."));
      setVisits([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <section>
      <PageHeader
        title="Guest visits"
        description="Anonymous sessions recorded when a traveller continues without an account."
        action={
          <button
            type="button"
            onClick={() => void fetchPage(page)}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            Refresh
          </button>
        }
      />

      {error && <ErrorBanner message={error} />}

      <div className="rounded-xl border border-stone-200 bg-white p-4">
        {loading ? (
          <LoadingRows />
        ) : visits.length === 0 ? (
          <EmptyState title="No guest visits" body="Guest sessions will appear here after the first visit is recorded." />
        ) : (
          <ul className="divide-y divide-stone-100">
            {visits.map((v) => (
              <li key={v.visitId} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="font-medium">{v.ipAddress}</div>
                  <div className="text-sm text-slate-600">
                    {v.platform || "Unknown platform"} · {v.visitId}
                  </div>
                </div>
                <div className="text-sm text-slate-600">
                  {v.visitTime ? new Date(v.visitTime).toLocaleString() : "—"}
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-slate-600">Total: {total}</div>
          <div className="flex items-center gap-2">
            <button
              className="rounded border border-slate-300 px-3 py-1 text-sm disabled:opacity-50"
              disabled={page <= 1 || loading}
              onClick={() => void fetchPage(page - 1)}
            >
              Previous
            </button>
            <span className="text-sm">
              Page {page} of {totalPages}
            </span>
            <button
              className="rounded border border-slate-300 px-3 py-1 text-sm disabled:opacity-50"
              disabled={page >= totalPages || loading}
              onClick={() => void fetchPage(page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
