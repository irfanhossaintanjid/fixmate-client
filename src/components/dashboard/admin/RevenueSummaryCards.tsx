import { CreditCard, ReceiptText } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { formatCurrency } from "@/lib/dashboard/format";
import type { AdminPaymentsSummary } from "@/types/admin-transaction";

export function RevenueSummaryCards({ summary }: { summary: AdminPaymentsSummary }) {
  const hasPayments = summary.count > 0;
  const revenueDetail = hasPayments
    ? `From ${summary.count} paid ${summary.count === 1 ? "payment" : "payments"}`
    : "No payments yet";
  const averageDetail = hasPayments ? "Average amount per payment" : "No payments yet";

  return (
    <section aria-label="Payment summary" className="grid items-stretch gap-4 sm:grid-cols-2">
      <StatCard
        title="Total Revenue"
        value={formatCurrency(summary.totalRevenue)}
        detail={revenueDetail}
        icon={ReceiptText}
        tone="indigo"
      />
      <StatCard
        title="Average Payment"
        value={formatCurrency(summary.averageAmount)}
        detail={averageDetail}
        icon={CreditCard}
        tone="green"
      />
    </section>
  );
}
