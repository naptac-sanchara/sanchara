import { useEffect, useState } from "react";
import { AdminApi, apiErrorMessage } from "../lib/api";
import { EmptyState, ErrorBanner, LoadingRows, PageHeader } from "../ui/states";

type UserItem = {
  userId: string;
  email: string;
  username?: string;
  isVerified?: boolean;
  createdAt: string;
};

export default function Users() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<UserItem[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const fetchPage = async (p = 1) => {
    setLoading(true);
    setError(null);
    try {
      const res = await AdminApi.listUsers(p, limit);
      const items = (res.data.items ?? []).map((it) => ({
        userId: it.id,
        email: it.email,
        username: it.username,
        isVerified: it.isVerified,
        createdAt: it.createdAt,
      }));
      setUsers(items);
      setTotal(res.data.total ?? 0);
      setPage(p);
    } catch (err) {
      setError(apiErrorMessage(err, "Users could not be loaded."));
      setUsers([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = users.filter((u) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      (u.email ?? "").toLowerCase().includes(q) ||
      (u.username ?? "").toLowerCase().includes(q) ||
      (u.userId ?? "").toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <section>
      <PageHeader
        title="Users"
        description="Registered travellers. Search applies to the current page."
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

      <div className="mb-4">
        <label htmlFor="user-search" className="sr-only">
          Search users
        </label>
        <input
          id="user-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search email, username, or id"
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm sm:max-w-sm"
        />
      </div>

      {error && <ErrorBanner message={error} />}

      <div className="rounded-xl border border-stone-200 bg-white p-4">
        {loading ? (
          <LoadingRows />
        ) : filtered.length === 0 ? (
          <EmptyState
            title={query ? "No matching users" : "No users on this page"}
            body={query ? "Try a different search on this page." : "New accounts will appear here after sign-up."}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-600">
                  <th className="py-3 font-medium">User</th>
                  <th className="py-3 font-medium">Status</th>
                  <th className="py-3 font-medium">Created</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.userId} className="border-t border-stone-100">
                    <td className="py-3">
                      <div className="font-medium">{u.username || u.email}</div>
                      <div className="text-xs text-slate-500">{u.email}</div>
                    </td>
                    <td className="py-3">{u.isVerified ? "Verified" : "Unverified"}</td>
                    <td className="py-3 text-slate-600">
                      {u.createdAt ? new Date(u.createdAt).toLocaleString() : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
