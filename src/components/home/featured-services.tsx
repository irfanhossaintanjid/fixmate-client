import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { getServices } from "@/lib/api/services";
import type { Service } from "@/types/service";

export function FeaturedServices() {
  return (
    <section id="featured-services" className="bg-background px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-8 max-w-xl text-center sm:mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-primary">
            Featured Solutions
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-foreground sm:text-3xl lg:text-[2.1rem]">
            Popular Repair Services
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-[0.95rem]">
            Explore repair options for the devices and appliances you rely on.
          </p>
        </div>

        <Suspense fallback={<PopularServicesSkeleton />}>
          <PopularServicesList />
        </Suspense>

        <div className="mt-8 flex justify-center">
          <Link
            href="/services"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-medium text-foreground shadow-sm transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Browse all repair services
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

async function PopularServicesList() {
  // Service results are intentionally fresh and may invoke time-dependent API code.
  // Defer this uncached section until request time under Cache Components.
  await connection();

  let services: Service[] = [];
  try {
    const result = await getServices({ sort: "newest", page: "1", limit: "6" });
    services = result.services.slice(0, 6);
  } catch {
    // Keep the homepage usable while the services API is unavailable.
  }

  if (!services.length) {
    return (
      <p className="rounded-2xl border border-border bg-card px-5 py-8 text-center text-sm text-muted-foreground">
        No approved services are available right now. Please check back soon.
      </p>
    );
  }

  return <ServicesGrid services={services} />;
}

function PopularServicesSkeleton() {
  return (
    <div role="status" aria-label="Loading popular services" className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="aspect-[16/10] animate-pulse bg-muted" />
          <div className="space-y-3 p-4 sm:p-5">
            <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
            <div className="h-3 w-full animate-pulse rounded bg-muted" />
            <div className="h-9 animate-pulse rounded bg-muted" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading popular repair services</span>
    </div>
  );
}
