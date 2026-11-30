import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ServiceDetails } from "@/components/services/ServiceDetails";
import { ServiceDetailsLoading } from "@/components/services/ServiceDetailsLoading";
import { getServiceById } from "@/lib/api/services";

export const metadata = {
  title: "Repair Service Details | FixMate",
  description: "View details, pricing and service information for a FixMate repair service.",
};

type ServiceDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default function ServiceDetailsPage({ params }: ServiceDetailsPageProps) {
  return (
    <Suspense fallback={<ServiceDetailsLoading />}>
      <ServiceDetailsContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailsContent({ params }: ServiceDetailsPageProps) {
  const { id } = await params;
  if (!/^[a-f\d]{24}$/i.test(id)) notFound();

  const service = await getServiceById(id);
  if (!service) notFound();

  return <ServiceDetails service={service} />;
}
