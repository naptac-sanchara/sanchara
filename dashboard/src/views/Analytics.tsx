import { useEffect, useMemo, useState } from "react";
import { AdminApi, apiErrorMessage } from "../lib/api";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";
import { EmptyState, ErrorBanner, PageHeader } from "../ui/states";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

type GuestsPoint = { time: string; count: number };
type HeatPoint = { latitude: number; longitude: number; weight: number };
type PermissionRow = { permission: string; status: string; count: number };

const toKm = (meters: number) => (meters / 1000).toFixed(2);

export const Analytics = () => {
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState<{
    distanceMeters: number;
    durationSeconds: number;
  } | null>(null);
  const [permissions, setPermissions] = useState<PermissionRow[]>([]);
  const [guests, setGuests] = useState<GuestsPoint[]>([]);
  const [heatmap, setHeatmap] = useState<HeatPoint[]>([]);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [ov, perm, ts, hm] = await Promise.all([
        AdminApi.analyticsOverview(),
        AdminApi.permissionsStats(),
        AdminApi.guestsTimeSeries({ days: 30 }),
        AdminApi.heatmap(),
      ]);

      setOverview({
        distanceMeters: ov.data.averages?.distanceMeters ?? 0,
        durationSeconds: ov.data.averages?.durationSeconds ?? 0,
      });
      setPermissions(
        (perm.data ?? []).map((r) => ({
          permission: r.permission ?? "Unknown",
          status: r.status ?? "unknown",
          count: Number(r.count ?? 0),
        })),
      );
      setGuests(
        (ts.data ?? []).map((it) => ({
          time: it.day,
          count: Number(it.visits ?? 0),
        })),
      );
      setHeatmap(
        (hm.data ?? []).map((h) => ({
          latitude: Number(h.lat ?? 0),
          longitude: Number(h.lng ?? 0),
          weight: Number(h.count ?? 0),
        })),
      );
    } catch (err) {
      setError(apiErrorMessage(err, "Analytics could not be loaded."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const permissionChart = useMemo(() => {
    const grouped: Record<string, { granted: number; denied: number }> = {};
    permissions.forEach((r) => {
      grouped[r.permission] ??= { granted: 0, denied: 0 };
      if (r.status.toLowerCase() === "granted") grouped[r.permission].granted += r.count;
      else grouped[r.permission].denied += r.count;
    });
    const labels = Object.keys(grouped);
    return {
      labels,
      datasets: [
        { label: "Granted", data: labels.map((l) => grouped[l].granted), backgroundColor: "#0f766e" },
        { label: "Denied", data: labels.map((l) => grouped[l].denied), backgroundColor: "#b91c1c" },
      ],
    };
  }, [permissions]);

  const guestChart = useMemo(
    () => ({
      labels: guests.map((p) => new Date(p.time).toLocaleDateString()),
      datasets: [
        {
          label: "Guest visits",
          data: guests.map((p) => p.count),
          borderColor: "#1f4e46",
          backgroundColor: "rgba(31,78,70,0.12)",
          tension: 0.25,
          fill: true,
        },
      ],
    }),
    [guests],
  );

  const avgDistanceKm = overview ? toKm(overview.distanceMeters) : "—";
  const avgDurationMin = overview ? Math.round(overview.durationSeconds / 60) : "—";
  const guestTotal = guests.reduce((sum, p) => sum + p.count, 0);

  return (
    <section>
      <PageHeader
        title="Analytics"
        description="Trip averages, guest visits, permission outcomes, and sampled locations from the last 30 days of guest data."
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
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-28 animate-pulse rounded-xl border border-stone-200 bg-white" />
            ))}
          </div>
          <div className="h-64 animate-pulse rounded-xl border border-stone-200 bg-white" />
        </div>
      ) : (
        <>
          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-stone-200 bg-white p-4">
              <div className="text-sm text-slate-600">Average distance</div>
              <div className="text-2xl font-semibold">{avgDistanceKm} km</div>
              <div className="mt-1 text-sm text-slate-500">Average duration: {avgDurationMin} min</div>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-4">
              <div className="text-sm text-slate-600">Guest visits in series</div>
              <div className="text-2xl font-semibold">{guestTotal}</div>
              <div className="mt-1 text-sm text-slate-500">{guests.length} days with visits</div>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-4">
              <div className="text-sm text-slate-600">Heatmap samples</div>
              <div className="text-2xl font-semibold">{heatmap.length}</div>
              <div className="mt-1 text-sm text-slate-500">Grouped to about 1 km</div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-stone-200 bg-white p-4 lg:col-span-2">
              <div className="mb-3 font-medium">Guest visits</div>
              {guests.length === 0 ? (
                <EmptyState title="No guest visit series" body="Visits will appear here after guests use the app." />
              ) : (
                <Line data={guestChart} options={{ responsive: true, plugins: { legend: { display: false } } }} />
              )}
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-4">
              <div className="mb-3 font-medium">Permissions</div>
              {permissions.length === 0 ? (
                <EmptyState title="No permission logs" body="Consent outcomes will appear after travellers respond to permission prompts." />
              ) : (
                <Bar data={permissionChart} options={{ responsive: true, plugins: { legend: { position: "bottom" } } }} />
              )}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-stone-200 bg-white p-4">
            <div className="mb-3 font-medium">Top sampled locations</div>
            {heatmap.length === 0 ? (
              <EmptyState title="No location samples" body="Trip points will appear here after completed trips sync." />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-600">
                      <th className="py-2 font-medium">Latitude</th>
                      <th className="py-2 font-medium">Longitude</th>
                      <th className="py-2 font-medium">Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {heatmap.slice(0, 12).map((h) => (
                      <tr key={`${h.latitude}-${h.longitude}`} className="border-t border-stone-100">
                        <td className="py-2 tabular-nums">{h.latitude.toFixed(3)}</td>
                        <td className="py-2 tabular-nums">{h.longitude.toFixed(3)}</td>
                        <td className="py-2 tabular-nums">{h.weight}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default Analytics;
