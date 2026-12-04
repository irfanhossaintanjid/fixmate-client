import { RequestsByStatus } from "@/components/dashboard/technician/RequestsByStatus";
import { RecentRequests } from "@/components/dashboard/technician/RecentRequests";
import { ServicePerformance } from "@/components/dashboard/technician/ServicePerformance";
import { TechnicianOverviewHeader } from "@/components/dashboard/technician/TechnicianOverviewHeader";
import { TechnicianQuickActions } from "@/components/dashboard/technician/TechnicianQuickActions";
import { TechnicianStats } from "@/components/dashboard/technician/TechnicianStats";
import { TechnicianPlanCard } from "@/components/dashboard/technician/TechnicianPlanCard";
import { dashboardFetch, dashboardPost, getDashboardSession } from "@/lib/dashboard/server-api";
import type { TechnicianOverviewData } from "@/lib/dashboard/technician";

export const metadata = { title: "Technician Dashboard | FixMate" };

type SearchParams = Promise<{ subscription?: string | string[]; session_id?: string | string[] }>;

export default async function TechnicianOverviewPage({ searchParams }: { searchParams: SearchParams }) {
  const session = await getDashboardSession();
  if (!session) return null;

  const params = await searchParams;
  const sessionId = Array.isArray(params.session_id) ? params.session_id[0] : params.session_id;
  const subscriptionState = Array.isArray(params.subscription) ? params.subscription[0] : params.subscription;
  let plan: "free" | "pro" = session.user.plan === "pro" ? "pro" : "free";
  let subscriptionError = false;
  if (subscriptionState === "success" && sessionId?.startsWith("cs_")) {
    try {
      await dashboardPost("payments/technician-subscription/verify", { sessionId });
      plan = "pro";
    } catch {
      subscriptionError = true;
    }
  }

  const data = await dashboardFetch<TechnicianOverviewData>("technician/dashboard/overview");

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
      <TechnicianOverviewHeader />
      <TechnicianStats data={data} />
      {subscriptionError ? <p role="alert" className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">We couldn’t confirm the Pro subscription yet. If Stripe shows the payment as successful, refresh this page in a moment.</p> : null}
      <RequestsByStatus data={data} />
      <div className="grid items-stretch gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">
        <RecentRequests requests={data.recentRequests} />
        <div className="grid content-start gap-5 sm:grid-cols-2 xl:grid-cols-1"><TechnicianPlanCard plan={plan} serviceCount={data.services.total} /><ServicePerformance stats={data.services} /><TechnicianQuickActions /></div>
      </div>
    </main>
  );
}
