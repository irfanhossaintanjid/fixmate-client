import { ClipboardList, Users, Wrench } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { AdminOverviewCharts } from "@/components/dashboard/admin/AdminOverviewCharts";
import { AdminPendingServicesPreview } from "@/components/dashboard/admin/AdminPendingServicesPreview";
import { dashboardFetch, getDashboardSession } from "@/lib/dashboard/server-api";
import type { AdminOverviewData } from "@/types/admin-overview";

export const metadata = { title: "Admin Overview | FixMate" };

export default async function AdminDashboardOverviewPage() {
  const session = await getDashboardSession();
  if (!session) return null;

  const stats = await dashboardFetch<AdminOverviewData>("admin/overview");

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
      <header className="space-y-2">
        <p className="inline-flex rounded-full bg-[#F0ECFF] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]">
          Administration
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Admin Overview
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          Monitor users, technicians, and pending service approvals across FixMate.
        </p>
      </header>

      <section
        aria-label="Admin overview statistics"
        className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          detail="All registered accounts on FixMate."
          icon={Users}
          tone="indigo"
        />
        <StatCard
          title="Total Technicians"
          value={stats.totalTechnicians}
          detail="Registered technician accounts."
          icon={Wrench}
          tone="green"
        />
        <StatCard
          title="Pending Services"
          value={stats.pendingServices}
          detail="Services awaiting review."
          icon={ClipboardList}
          tone="amber"
        />
      </section>

      <AdminOverviewCharts
        totalBookings={stats.totalBookings}
        bookingsByStatus={stats.bookingsByStatus}
        monthlyRevenue={stats.monthlyRevenue}
      />

      <AdminPendingServicesPreview
        count={stats.pendingServices}
        services={stats.pendingServicePreview}
      />
    </main>
  );
}
