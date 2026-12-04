export type UserRole = "customer" | "technician" | "admin";

export function getDashboardPath(role: unknown): string {
  if (role === "technician") return "/dashboard/technician";
  if (role === "admin") return "/dashboard/admin";
  return "/dashboard/customer";
}

/** Preserve a requested dashboard deep link only when it matches the user's role. */
export function getDashboardRedirectPath(role: unknown, redirectTo?: string): string {
  const dashboardPath = getDashboardPath(role);
  if (!redirectTo) return dashboardPath;

  const requestedRole = /^\/dashboard\/(customer|technician|admin)(?:\/|$)/.exec(redirectTo)?.[1];
  const currentRole = dashboardPath.slice("/dashboard/".length);
  return requestedRole && requestedRole !== currentRole ? dashboardPath : redirectTo;
}
