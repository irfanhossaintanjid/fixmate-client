import "server-only";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function getDashboardSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function getDashboardApiToken(): Promise<string | null> {
  try {
    const result = await auth.api.getToken({ headers: await headers() });
    return result.token || null;
  } catch {
    return null;
  }
}

export async function dashboardFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/$/, "");
  if (!baseUrl) throw new Error("The API URL is not configured.");
  const token = await getDashboardApiToken();
  if (!token) throw new Error("Unable to load dashboard data.");

  try {
    const headers = new Headers(options.headers);
    headers.set("Authorization", `Bearer ${token}`);
    if (options.body && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    const response = await fetch(`${baseUrl}/api/${path.replace(/^\//, "")}`, {
      ...options,
      headers,
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Unable to load dashboard data.");
    return await response.json() as T;
  } catch {
    // Keep low-level network errors out of the rendered error UI and route logs.
    throw new Error("Unable to load dashboard data.");
  }
}

export async function dashboardPost<T>(path: string, body: unknown): Promise<T> {
  return dashboardFetch<T>(path, {
    method: "POST",
    body: JSON.stringify(body),
  });
}
