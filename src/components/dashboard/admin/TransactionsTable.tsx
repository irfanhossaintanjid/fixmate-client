import { EmptyState } from "@/components/dashboard/EmptyState";
import { CopyTransactionButton } from "@/components/dashboard/CopyTransactionButton";
import { LocalPaymentDate } from "@/components/dashboard/admin/LocalPaymentDate";
import { PaymentBadge } from "@/components/ui/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency } from "@/lib/dashboard/format";
import type { AdminTransaction } from "@/types/admin-transaction";

export function TransactionsTable({ payments }: { payments: AdminTransaction[] }) {
  return (
    <section aria-label="All transactions" className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-5">
        <h2 className="text-base font-semibold text-foreground">All Transactions</h2>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
          {payments.length} {payments.length === 1 ? "payment" : "payments"}
        </span>
      </div>

      {payments.length === 0 ? (
        <div className="p-3 sm:p-5">
          <EmptyState
            title="No transactions yet"
            description="Successful customer and technician payments will appear here."
            showAction={false}
          />
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <Table className="min-w-[980px] table-fixed">
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead scope="col" className="w-[17%] px-4">Customer</TableHead>
                  <TableHead scope="col" className="w-[17%] px-3">Technician</TableHead>
                  <TableHead scope="col" className="w-[21%] px-3">Service</TableHead>
                  <TableHead scope="col" className="w-[14%] px-3">Amount</TableHead>
                  <TableHead scope="col" className="w-[19%] px-3">Transaction ID</TableHead>
                  <TableHead scope="col" className="w-[12%] px-3">Payment Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id} className="transition-colors hover:bg-[#F8F6FD] dark:hover:bg-[#3B3355]">
                    <TableCell className="px-4"><Person name={payment.customerName} fallback="Customer" /></TableCell>
                    <TableCell className="px-3"><Person name={payment.technicianName} fallback="Technician" /></TableCell>
                    <TableCell className="px-3">
                      <p className="line-clamp-2 text-sm font-medium text-foreground" title={payment.serviceTitle || "Repair service"}>
                        {payment.serviceTitle || "Repair service"}
                      </p>
                    </TableCell>
                    <TableCell className="px-3">
                      <div className="space-y-1.5">
                        <p className="font-semibold tabular-nums text-foreground">{formatCurrency(payment.amount)}</p>
                        <PaymentBadge status={payment.paymentStatus} />
                      </div>
                    </TableCell>
                    <TableCell className="px-3"><TransactionId value={payment.transactionId} /></TableCell>
                    <TableCell className="px-3"><LocalPaymentDate value={payment.paidAt} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="grid gap-3 p-3 md:hidden">
            {payments.map((payment) => (
              <article key={payment.id} className="min-w-0 rounded-xl border border-border bg-card p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Service</p>
                    <p className="mt-1 line-clamp-2 text-sm font-semibold text-foreground" title={payment.serviceTitle || "Repair service"}>
                      {payment.serviceTitle || "Repair service"}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-semibold tabular-nums text-foreground">{formatCurrency(payment.amount)}</p>
                    <div className="mt-1"><PaymentBadge status={payment.paymentStatus} /></div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-3">
                  <div className="min-w-0"><p className="mb-1 text-[11px] font-medium text-muted-foreground">Customer</p><Person name={payment.customerName} fallback="Customer" compact /></div>
                  <div className="min-w-0"><p className="mb-1 text-[11px] font-medium text-muted-foreground">Technician</p><Person name={payment.technicianName} fallback="Technician" compact /></div>
                  <div className="col-span-2 min-w-0"><p className="mb-1 text-[11px] font-medium text-muted-foreground">Transaction ID</p><TransactionId value={payment.transactionId} /></div>
                  <div className="col-span-2"><p className="mb-1 text-[11px] font-medium text-muted-foreground">Payment Date</p><LocalPaymentDate value={payment.paidAt} /></div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      <p className="border-t border-border bg-muted/20 px-4 py-3 text-xs text-muted-foreground">
        Showing {payments.length} {payments.length === 1 ? "transaction" : "transactions"}
      </p>
    </section>
  );
}

function Person({ name, fallback, compact = false }: { name?: string | null; fallback: string; compact?: boolean }) {
  const displayName = name?.trim() || fallback;
  const initials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "?";

  return (
    <div className="flex min-w-0 items-center gap-2">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#EEE9FF] text-[10px] font-semibold text-[#5145CD] dark:bg-[#403953] dark:text-[#C4BFFF]" aria-hidden="true">
        {initials}
      </span>
      <span className={`truncate text-sm text-foreground ${compact ? "max-w-[110px]" : "max-w-[150px]"}`} title={displayName}>
        {displayName}
      </span>
    </div>
  );
}

function TransactionId({ value }: { value: string }) {
  if (!value) return <span className="text-sm text-muted-foreground">—</span>;

  return (
    <span className="inline-flex min-w-0 max-w-full items-center gap-1 rounded-lg border border-border bg-muted/30 pl-2">
      <code className="max-w-[110px] truncate font-mono text-[11px] text-muted-foreground lg:max-w-[150px]" title={value}>
        {value}
      </code>
      <CopyTransactionButton value={value} />
    </span>
  );
}

