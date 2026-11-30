import { AdminBookingsPage } from "@/components/dashboard/admin/AdminBookingsPage";
import { dashboardFetch, getDashboardSession } from "@/lib/dashboard/server-api";
import type { AdminBookingsPageData } from "@/types/admin-booking";

export const metadata = { title: "All Bookings | FixMate" };

export default async function AdminBookingsRoute() {
  const session = await getDashboardSession();
  if (!session) return null;

  const initialData = await dashboardFetch<AdminBookingsPageData>(
    "admin/bookings?status=all&page=1&limit=10",
  );

  return <AdminBookingsPage initialData={initialData} />;
}
