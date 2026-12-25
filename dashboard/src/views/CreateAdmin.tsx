import { useState } from "react";
import { AdminApi, apiErrorMessage } from "../lib/api";
import { PageHeader } from "../ui/states";

export const CreateAdmin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      await AdminApi.createAdmin({ email, password });
      setSuccess("Admin account created. Share the password through a private channel.");
      setEmail("");
      setPassword("");
    } catch (err) {
      setError(apiErrorMessage(err, "The admin account could not be created."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-lg">
      <PageHeader
        title="Create admin"
        description="Only a super admin can add another admin. Passwords must be at least 8 characters."
      />
      <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-stone-200 bg-white p-6">
        <div>
          <label htmlFor="admin-email" className="block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            required
          />
        </div>
        <div>
          <label htmlFor="admin-password" className="block text-sm font-medium text-slate-700">
            Temporary password
          </label>
          <input
            id="admin-password"
            type="password"
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            required
          />
        </div>
        {success && <p className="text-sm text-emerald-700">{success}</p>}
        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {loading ? "Creating…" : "Create admin"}
        </button>
      </form>
    </section>
  );
};
