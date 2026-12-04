import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type PendingServicePreview = {
  id: string;
  title: string;
  technicianName: string;
  category: string;
  basePrice: number;
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function AdminPendingServicesPreview({
  count,
  services,
}: {
  count: number;
  services: PendingServicePreview[];
}) {
  return (
    <Card className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <h2 className="text-base font-semibold text-foreground">
            Pending services
          </h2>
          <Badge
            variant="secondary"
            className="rounded-full bg-orange-50 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300"
          >
            {count} pending
          </Badge>
        </div>
        <Link
          href="/dashboard/admin/services"
          className="inline-flex min-h-10 items-center gap-1 rounded-lg px-2 text-sm font-medium text-primary hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          View all <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </header>

      {services.length === 0 ? (
        <div className="border-t border-border px-5 py-10 text-center sm:px-6">
          <span className="mx-auto flex size-11 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]">
            <Wrench className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-3 font-medium text-foreground">
            No pending services
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            New technician submissions will appear here for review.
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto border-t border-border">
            <Table className="min-w-[680px]">
              <TableHeader>
                <TableRow className="bg-[#F8F7FC] hover:bg-[#F8F7FC] dark:bg-[#28233C] dark:hover:bg-[#28233C]">
                  <TableHead scope="col" className="px-5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Service
                  </TableHead>
                  <TableHead scope="col" className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Technician
                  </TableHead>
                  <TableHead scope="col" className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Category
                  </TableHead>
                  <TableHead scope="col" className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Base price
                  </TableHead>
                  <TableHead scope="col" className="px-5 text-right text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {services.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell className="max-w-[300px] px-5 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]">
                          <Wrench className="size-4" aria-hidden="true" />
                        </span>
                        <span className="truncate font-medium text-foreground" title={service.title}>
                          {service.title}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-40 truncate text-sm text-foreground" title={service.technicianName}>
                      {service.technicianName}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="border-[#E5E1F0] bg-[#F7F5FF] text-[#5145CD] dark:border-[#403953] dark:bg-[#28233C] dark:text-[#A5B4FC]">
                        {service.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold tabular-nums text-foreground">
                      {currencyFormatter.format(service.basePrice)}
                    </TableCell>
                    <TableCell className="px-5 text-right">
                      <Link
                        href="/dashboard/admin/services"
                        className="inline-flex min-h-9 items-center rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        Review
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="px-5 py-3 text-xs text-muted-foreground sm:px-6">
            Showing {services.length} of {count} pending services
          </p>
        </>
      )}
    </Card>
  );
}
