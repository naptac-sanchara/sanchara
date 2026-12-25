import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AdminApi, apiErrorMessage } from "../lib/api";
import { EmptyState, ErrorBanner, PageHeader } from "../ui/states";

type DashboardData = Awaited<ReturnType<typeof AdminApi.dashboard>>["data"]["metrics"];

const cards: { key: keyof DashboardData["totals"]; label: string }[] = [
  { key: "users", label: "Registered users" },
  { key: "verifiedUsers", label: "Verified users" },
  { key: "trips", label: "Trips" },
  { key: "activeTrips", label: "Trips in progress" },
  { key: "guestVisits", label: "Guest visits" },
  { key: "sosEvents", label: "SOS events" },
];

export const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<DashboardData | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await AdminApi.dashboard();
      setMetrics(res.data.metrics);
    } catch (err) {
      setMetrics(null);
      setError(apiErrorMessage(err, "Overview data could not be loaded."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  return (
    <section>
      <PageHeader
        title="Overview"
        description="Counts from the Sanchara API. Refresh to load the latest figures."
        action={
          <button
            type="button"
            onClick={() => void load()}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            Refresh
          </button>
        }
      />

      {error && <ErrorBanner message={error} />}

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="h-28 animate-pulse rounded-xl border border-stone-200 bg-white" />
          ))}
        </div>
      ) : metrics ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <div key={card.key} className="rounded-xl border border-stone-200 bg-white p-4">
                <p className="text-sm text-slate-600">{card.label}</p>
                <p className="mt-2 text-3xl font-semibold tabular-nums">{metrics.totals[card.key]}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-stone-200 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-medium">Recent users</h2>
                <Link to="/users" className="text-sm text-slate-600 hover:text-slate-900">
                  View all
                </Link>
              </div>
              {metrics.recent.users.length === 0 ? (
                <EmptyState title="No users yet" body="Registered travellers will appear here after they sign up." />
              ) : (
                <ul className="divide-y divide-stone-100">
                  {metrics.recent.users.map((user) => (
                    <li key={user.id} className="flex items-center justify-between py-2 text-sm">
                      <span>{user.email}</span>
                      <span className="text-slate-500">{user.isVerified ? "Verified" : "Unverified"}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-medium">Recent guest visits</h2>
                <Link to="/guests" className="text-sm text-slate-600 hover:text-slate-900">
                  View all
                </Link>
              </div>
              {metrics.recent.guestVisits.length === 0 ? (
                <EmptyState title="No guest visits yet" body="Guest sessions from the app will appear here." />
              ) : (
                <ul className="divide-y divide-stone-100">
                  {metrics.recent.guestVisits.map((visit) => (
                    <li key={visit.id} className="flex items-center justify-between py-2 text-sm">
                      <span>{visit.username || visit.device_id || `Visit ${visit.id}`}</span>
                      <span className="text-slate-500">
                        {visit.created_at ? new Date(visit.created_at).toLocaleString() : "—"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      ) : (
        !error && <EmptyState title="No overview data" body="The API returned an empty dashboard payload." />
      )}
    </section>
  );
};
