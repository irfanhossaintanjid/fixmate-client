import { AdminServiceApprovalPage } from "@/components/dashboard/admin/AdminServiceApprovalPage";
import { dashboardFetch, getDashboardSession } from "@/lib/dashboard/server-api";
import type { AdminServicesPageData } from "@/types/admin-service";

export const metadata = { title: "Service Approval | FixMate" };

export default async function AdminServicesRoute() {
  const session = await getDashboardSession();
  if (!session) return null;

  const initialData = await dashboardFetch<AdminServicesPageData>(
    "admin/services?status=pending&page=1&limit=10",
  );

  return <AdminServiceApprovalPage initialData={initialData} />;
}
