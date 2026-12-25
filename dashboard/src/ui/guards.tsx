import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/auth";

export const RequireAuth = ({ children }: { children: ReactNode }) => {
  const token = useAuthStore((s) => s.token);
  if (!token) return <Navigate to="/signin" replace />;
  return children;
};

export const RequireGuest = ({ children }: { children: ReactNode }) => {
  const token = useAuthStore((s) => s.token);
  if (token) return <Navigate to="/dashboard" replace />;
  return children;
};

export const RequireSuperAdmin = ({ children }: { children: ReactNode }) => {
  const user = useAuthStore((s) => s.user);
  if (!user) return <Navigate to="/signin" replace />;
  if (user.role !== "SUPER_ADMIN") return <Navigate to="/dashboard" replace />;
  return children;
};
