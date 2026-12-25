import { createBrowserRouter, Navigate } from "react-router-dom";
import { Layout } from "./ui/Layout";
import { RequireAuth, RequireGuest, RequireSuperAdmin } from "./ui/guards";
import { AdminSignin } from "./views/AdminSignin";
import { CreateAdmin } from "./views/CreateAdmin";
import { Dashboard } from "./views/Dashboard";
import Users from "./views/Users";
import Guests from "./views/Guests";
import Analytics from "./views/Analytics";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      {
        path: "signin",
        element: (
          <RequireGuest>
            <AdminSignin />
          </RequireGuest>
        ),
      },
      {
        path: "users",
        element: (
          <RequireAuth>
            <Users />
          </RequireAuth>
        ),
      },
      {
        path: "guests",
        element: (
          <RequireAuth>
            <Guests />
          </RequireAuth>
        ),
      },
      {
        path: "analytics",
        element: (
          <RequireAuth>
            <Analytics />
          </RequireAuth>
        ),
      },
      {
        path: "create",
        element: (
          <RequireSuperAdmin>
            <CreateAdmin />
          </RequireSuperAdmin>
        ),
      },
      {
        path: "dashboard",
        element: (
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        ),
      },
      { path: "*", element: <Navigate to="/dashboard" replace /> },
    ],
  },
]);
