import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { BarChart3, Home, LogOut, Menu, UserPlus, Users, UserRound, X } from "lucide-react";
import { useAuthStore } from "../store/auth";
import { useState, type ReactNode } from "react";

const SidebarLink = ({
  to,
  label,
  icon,
  onClick,
}: {
  to: string;
  label: string;
  icon: ReactNode;
  onClick?: () => void;
}) => {
  const loc = useLocation();
  const active = loc.pathname === to;
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
        active ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
      }`}
    >
      <span className={active ? "text-white" : "text-slate-500"}>{icon}</span>
      <span>{label}</span>
    </Link>
  );
};

export const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, token, clearAuth } = useAuthStore();
  const [open, setOpen] = useState(false);
  const isSignin = location.pathname === "/signin";

  const handleLogout = () => {
    clearAuth();
    navigate("/signin");
  };

  if (isSignin) {
    return (
      <div className="min-h-screen bg-[#f4f1ea] text-slate-900">
        <Outlet />
      </div>
    );
  }

  const close = () => setOpen(false);

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-slate-900">
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-stone-200 bg-white transition-transform md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center gap-3 border-b border-stone-200 px-4">
            <img src="/logo.png" alt="Sanchara" className="h-8 w-auto object-contain" />
            <button
              className="ml-auto rounded-md p-1.5 hover:bg-slate-100 md:hidden"
              onClick={close}
              aria-label="Close sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
            <SidebarLink to="/dashboard" label="Overview" icon={<Home className="h-5 w-5" />} onClick={close} />
            <SidebarLink to="/users" label="Users" icon={<Users className="h-5 w-5" />} onClick={close} />
            <SidebarLink to="/guests" label="Guest visits" icon={<UserRound className="h-5 w-5" />} onClick={close} />
            <SidebarLink to="/analytics" label="Analytics" icon={<BarChart3 className="h-5 w-5" />} onClick={close} />
            {user?.role === "SUPER_ADMIN" && (
              <SidebarLink to="/create" label="Create admin" icon={<UserPlus className="h-5 w-5" />} onClick={close} />
            )}
          </nav>
          <div className="border-t border-stone-200 p-3">
            {token && (
              <div className="mb-3 px-2">
                <div className="truncate text-sm font-medium">{user?.email}</div>
                <div className="text-xs capitalize text-slate-500">{user?.role?.toLowerCase().replace("_", " ")}</div>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {open && (
        <button
          className="fixed inset-0 z-40 bg-slate-900/40 md:hidden"
          onClick={close}
          aria-label="Close menu"
        />
      )}

      <div className="md:ml-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-stone-200 bg-white/95 px-4 backdrop-blur">
          <button
            className="rounded-md p-2 hover:bg-slate-100 md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="text-base font-semibold">Sanchara admin</h1>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
