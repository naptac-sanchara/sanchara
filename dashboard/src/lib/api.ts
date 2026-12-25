import axios, { type AxiosInstance, type AxiosRequestHeaders } from "axios";

export type AdminRole = "USER" | "ADMIN" | "SUPER_ADMIN";

export interface AdminUser {
  id: string;
  email: string;
  role: AdminRole;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: AdminUser & { _id?: string };
    token: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

function normalizeBaseUrl(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;
  return value.replace(/\/+$/, "");
}

export const apiBaseUrl = normalizeBaseUrl(import.meta.env.VITE_API_BASE_URL);
export const isApiConfigured = Boolean(apiBaseUrl);

export class ApiConfigError extends Error {
  constructor() {
    super("VITE_API_BASE_URL is not set. Add it in the Vercel project environment, then redeploy.");
    this.name = "ApiConfigError";
  }
}

let tokenSupplier: () => string | null = () => null;

export const setAuthTokenSupplier = (fn: () => string | null) => {
  tokenSupplier = fn;
};

export const createApiClient = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: apiBaseUrl ?? undefined,
    headers: { "Content-Type": "application/json" },
    withCredentials: false,
    timeout: 20000,
  });

  instance.interceptors.request.use((config) => {
    if (!isApiConfigured) {
      return Promise.reject(new ApiConfigError());
    }
    const token = tokenSupplier();
    if (token) {
      if (!config.headers) {
        config.headers = {} as AxiosRequestHeaders;
      }
      (config.headers as AxiosRequestHeaders)["Authorization"] = `Bearer ${token}`;
    }
    return config;
  });

  return instance;
};

export const api = createApiClient();

export function apiErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof ApiConfigError) return err.message;
  if (axios.isAxiosError(err)) {
    if (!err.response) {
      return "The API could not be reached. Check the network and VITE_API_BASE_URL.";
    }
    const data = err.response.data as { message?: string; error?: string } | undefined;
    return data?.message || data?.error || fallback;
  }
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}

export function normalizeAdminUser(user: AdminUser & { _id?: string }): AdminUser {
  return {
    id: user.id || user._id || "",
    email: user.email,
    role: user.role,
  };
}

export const AdminApi = {
  signin: (payload: { email: string; password: string }) =>
    api.post<AuthResponse>("/api/admin/signin", payload).then((r) => r.data),
  createAdmin: (payload: { email: string; password: string; firstName?: string; lastName?: string }) =>
    api.post<ApiResponse<{ user: AdminUser }>>("/api/admin/create", payload).then((r) => r.data),
  dashboard: () =>
    api
      .get<
        ApiResponse<{
          metrics: {
            totals: {
              users: number;
              verifiedUsers: number;
              admins: number;
              superAdmins: number;
              trips: number;
              activeTrips: number;
              sosEvents: number;
              guestVisits: number;
            };
            recent: {
              users: { id: string; email: string; username?: string; isVerified: boolean; createdAt: string }[];
              admins: { id: string; email: string; role: string; createdAt: string }[];
              guestVisits: {
                id: number;
                username: string | null;
                device_id: string | null;
                platform: string | null;
                created_at: string;
              }[];
            };
          };
        }>
      >("/api/admin/dashboard")
      .then((r) => r.data),

  listUsers: (page = 1, limit = 20) =>
    api
      .get<
        ApiResponse<{
          items: {
            id: string;
            email: string;
            username?: string;
            isVerified: boolean;
            createdAt: string;
          }[];
          total: number;
          page: number;
          pageSize: number;
        }>
      >("/api/admin/users", { params: { page, pageSize: limit, limit } })
      .then((r) => r.data),

  listGuests: (page = 1, limit = 20) =>
    api
      .get<
        ApiResponse<{
          items: {
            id: number;
            ip_address: string | null;
            platform: string | null;
            created_at: string;
          }[];
          total: number;
        }>
      >("/api/admin/guests", { params: { page, pageSize: limit, limit } })
      .then((r) => r.data),

  analyticsOverview: () =>
    api
      .get<
        ApiResponse<{
          averages: { distanceMeters: number; durationSeconds: number };
          timeseries: {
            trips: { day: string; trips: number; distance: number; duration: number }[];
            activeUsers: { day: string; users: number }[];
          };
        }>
      >("/api/admin/analytics/overview")
      .then((r) => r.data),

  guestsTimeSeries: (params?: { days?: number }) =>
    api
      .get<ApiResponse<{ day: string; visits: number }[]>>("/api/admin/analytics/guests/timeseries", { params })
      .then((r) => r.data),

  permissionsStats: () =>
    api
      .get<ApiResponse<{ permission: string; status: string; count: number }[]>>("/api/admin/analytics/permissions")
      .then((r) => r.data),

  heatmap: () =>
    api
      .get<ApiResponse<{ lat: number; lng: number; count: number }[]>>("/api/admin/analytics/heatmap")
      .then((r) => r.data),
};
