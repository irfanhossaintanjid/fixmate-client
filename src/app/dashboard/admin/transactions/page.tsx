import { RevenueSummaryCards } from "@/components/dashboard/admin/RevenueSummaryCards";
import { TransactionsHeader } from "@/components/dashboard/admin/TransactionsHeader";
import { TransactionsTable } from "@/components/dashboard/admin/TransactionsTable";
import { dashboardFetch, getDashboardSession } from "@/lib/dashboard/server-api";
import type { AdminPaymentsResponse } from "@/types/admin-transaction";

export const metadata = { title: "Transactions | FixMate" };

export default async function AdminTransactionsRoute() {
  const session = await getDashboardSession();
  if (!session) return null;

  const data = await dashboardFetch<AdminPaymentsResponse>("admin/payments");

  return (
    <main className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
      <TransactionsHeader />
      <RevenueSummaryCards summary={data.summary} />
      <TransactionsTable payments={data.payments} />
    </main>
  );
}
