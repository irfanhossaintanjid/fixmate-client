"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/card";
import type { AdminOverviewBookingStatus } from "@/types/admin-overview";

const statusPresentation: Record<
  AdminOverviewBookingStatus,
  { label: string; color: string }
> = {
  completed: { label: "Completed", color: "#16A34A" },
  "in-progress": { label: "In Progress", color: "#F59E0B" },
  accepted: { label: "Accepted", color: "#6366F1" },
  requested: { label: "Requested", color: "#3B82F6" },
  rejected: { label: "Rejected", color: "#EF4444" },
  cancelled: { label: "Cancelled", color: "#64748B" },
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const preciseCurrencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function formatMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  if (!year || !month) return value;
  return new Intl.DateTimeFormat("en-US", { month: "short" }).format(
    new Date(Date.UTC(year, month - 1, 1)),
  );
}

export function AdminOverviewCharts({
  totalBookings,
  bookingsByStatus,
  monthlyRevenue,
}: {
  totalBookings: number;
  bookingsByStatus: Array<{
    status: AdminOverviewBookingStatus;
    count: number;
  }>;
  monthlyRevenue: Array<{ month: string; revenue: number }>;
}) {
  const statusData = bookingsByStatus.map(({ status, count }) => ({
    status,
    name: statusPresentation[status].label,
    value: count,
    color: statusPresentation[status].color,
  }));
  const hasPayments = monthlyRevenue.some((month) => month.revenue > 0);

  return (
    <section
      aria-label="Booking and revenue overview"
      className="grid gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]"
    >
      <Card className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <header className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Bookings by status
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Current booking counts across FixMate
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-[#F0ECFF] px-2.5 py-1 text-[11px] font-medium text-[#5145CD] dark:bg-[#403953] dark:text-[#C4BFFF]">
            {totalBookings} total
          </span>
        </header>

        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[minmax(180px,0.9fr)_minmax(0,1.1fr)] xl:grid-cols-1 2xl:grid-cols-[minmax(180px,0.9fr)_minmax(0,1.1fr)]">
          <div
            className="relative mx-auto h-[210px] w-full max-w-[250px]"
            role="img"
            aria-label={`Bookings by status. ${statusData
              .map((item) => `${item.name}: ${item.value}`)
              .join(", ")}. Total bookings: ${totalBookings}.`}
          >
            <ResponsiveContainer
              width="100%"
              height="100%"
              initialDimension={{ width: 240, height: 210 }}
            >
              <PieChart>
                <Pie
                  data={statusData.filter((item) => item.value > 0)}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius="62%"
                  outerRadius="83%"
                  paddingAngle={2}
                  stroke="none"
                  isAnimationActive={false}
                >
                  {statusData
                    .filter((item) => item.value > 0)
                    .map((item) => (
                      <Cell key={item.status} fill={item.color} />
                    ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [
                    `${value} bookings`,
                    String(name),
                  ]}
                  contentStyle={{
                    borderRadius: 12,
                    borderColor: "var(--border)",
                    background: "var(--card)",
                    color: "var(--foreground)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold leading-none tabular-nums text-foreground">
                {totalBookings}
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Total
              </span>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-[11px]">
            {statusData.map((item) => (
              <li
                key={item.status}
                className="flex min-w-0 items-center justify-between gap-2"
              >
                <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate">{item.name}</span>
                </span>
                <span className="font-semibold tabular-nums text-foreground">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Card>

      <Card className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <header>
          <h2 className="text-base font-semibold text-foreground">
            Revenue by month
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Payments collected over the last six months
          </p>
        </header>
        <div className="mt-5 h-[245px] min-w-0 w-full" role="img" aria-label="Monthly paid revenue chart">
          <ResponsiveContainer
            width="100%"
            height="100%"
            initialDimension={{ width: 420, height: 245 }}
          >
            <BarChart
              data={monthlyRevenue}
              margin={{ top: 12, right: 8, left: 0, bottom: 0 }}
              barCategoryGap="34%"
            >
              <CartesianGrid
                vertical={false}
                stroke="var(--border)"
                strokeDasharray="3 3"
              />
              <XAxis
                dataKey="month"
                tickFormatter={formatMonth}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                dy={8}
              />
              <YAxis
                width={52}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                tickFormatter={(value: number) => currencyFormatter.format(value)}
              />
              <Tooltip
                labelFormatter={(label) => formatMonth(String(label))}
                formatter={(value) => [
                  preciseCurrencyFormatter.format(Number(value)),
                  "Paid revenue",
                ]}
                contentStyle={{
                  borderRadius: 12,
                  borderColor: "var(--border)",
                  background: "var(--card)",
                  color: "var(--foreground)",
                }}
              />
              <Bar
                dataKey="revenue"
                name="Paid revenue"
                fill="#6366F1"
                radius={[7, 7, 0, 0]}
                maxBarSize={34}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {hasPayments
            ? "Revenue is based on completed paid transactions."
            : "No paid transactions in this period."}
        </p>
      </Card>
    </section>
  );
}
