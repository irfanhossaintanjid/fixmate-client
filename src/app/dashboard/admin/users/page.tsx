import { ManageUsersPage } from "@/components/dashboard/admin/ManageUsersPage";
import { dashboardFetch, getDashboardSession } from "@/lib/dashboard/server-api";
import type { AdminUsersPageData } from "@/types/admin-user";

export const metadata = { title: "Manage Users | FixMate" };

export default async function AdminUsersRoute() {
  const session = await getDashboardSession();
  if (!session) return null;

  const initialData = await dashboardFetch<AdminUsersPageData>("admin/users?page=1&limit=10");

  return <ManageUsersPage initialData={initialData} />;
}
