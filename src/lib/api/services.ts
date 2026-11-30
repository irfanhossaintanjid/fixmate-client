import type { Service, ServicesResponse } from "@/types/service";

export type ServicesQuery = {
  search?: string;
  category?: string;
  mode?: string;
  sort?: string;
  page?: string;
  limit?: string;
};

export async function getServices(query: ServicesQuery): Promise<ServicesResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/$/, "");
  if (!baseUrl) throw new Error("The services API URL is not configured.");

  const params = new URLSearchParams();
  for (const key of ["search", "category", "mode", "sort", "page", "limit"] as const) {
    const value = query[key];
    if (value) params.set(key, value);
  }

  try {
    const response = await fetch(`${baseUrl}/api/services?${params.toString()}`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Unable to fetch services.");
    return await response.json() as ServicesResponse;
  } catch {
    // Convert connection failures into the same friendly services error state.
    throw new Error("Unable to fetch services.");
  }
}

export async function getServiceById(id: string): Promise<Service | null> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/$/, "");
  if (!baseUrl) throw new Error("The services API URL is not configured.");

  try {
    const response = await fetch(`${baseUrl}/api/services/${encodeURIComponent(id)}`, {
      cache: "no-store",
    });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error("Unable to fetch service details.");

    const result = await response.json() as { service?: Service };
    if (!result.service || result.service.id !== id) {
      throw new Error("Unable to fetch service details.");
    }
    return result.service;
  } catch {
    throw new Error("Unable to fetch service details.");
  }
}
