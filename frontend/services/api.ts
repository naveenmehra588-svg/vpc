import { checkoutSchema, createAppointmentSchema, productFilterSchema } from "@vetpetcare/shared";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

type ApiOptions = RequestInit & {
  token?: string;
};

async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    cache: options.method && options.method !== "GET" ? "no-store" : options.cache,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: response.statusText }));
    throw new Error(error.error ?? "VetPetCare API request failed");
  }

  return response.json() as Promise<T>;
}

export const vetPetCareApi = {
  login: (input: { email: string; name?: string; provider?: "GOOGLE" | "EMAIL" }) =>
    apiFetch<{ token: string; user: unknown }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(input),
    }),

  createAppointment: (input: unknown, token: string) =>
    apiFetch<{ appointment: unknown }>("/api/appointments", {
      method: "POST",
      token,
      body: JSON.stringify(createAppointmentSchema.parse(input)),
    }),

  listProducts: (query: Record<string, string | number | boolean | undefined> = {}) => {
    const filters = productFilterSchema.parse(query);
    const params = new URLSearchParams(
      Object.entries(filters)
        .filter(([, value]) => value !== undefined)
        .map(([key, value]) => [key, String(value)]),
    );

    return apiFetch<{ products: unknown[] }>(`/api/products?${params.toString()}`);
  },

  checkout: (input: unknown, token: string) =>
    apiFetch<{ order: unknown; next: string }>("/api/orders/checkout", {
      method: "POST",
      token,
      body: JSON.stringify(checkoutSchema.parse(input)),
    }),

  createVideoToken: (consultationId: string, token: string) =>
    apiFetch<{ appId?: string; channel: string; token: string; expiresIn: number }>(
      `/api/video-sessions/${consultationId}/token`,
      { method: "POST", token },
    ),
};
