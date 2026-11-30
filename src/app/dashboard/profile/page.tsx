import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ProfileForm } from "@/components/dashboard/profile/ProfileForm";
import { ProfileHeader } from "@/components/dashboard/profile/ProfileHeader";
import { GoogleAccountLinkCard } from "@/components/dashboard/profile/GoogleAccountLinkCard";
import { getDashboardSession } from "@/lib/dashboard/server-api";
import { auth, googleOAuthEnabled } from "@/lib/auth";
import type { SavedProfile } from "@/lib/actions/profile";
import type { UserRole } from "@/lib/roles";

export const metadata = { title: "Update Profile | FixMate" };

type ProfilePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const params = await searchParams;
  const session = await getDashboardSession();
  if (!session) redirect("/sign-in?redirect=%2Fdashboard%2Fprofile");
  const accounts = await auth.api.listUserAccounts({ headers: await headers() });

  const role = (session.user.role || "customer") as UserRole;
  const googleLinkStatus = typeof params.googleLink === "string"
    ? params.googleLink === "success" || params.googleLink === "error" || params.googleLink === "account_not_linked"
      ? params.googleLink
      : undefined
    : undefined;
  const profile: SavedProfile = {
    name: session.user.name || "",
    email: session.user.email,
    role,
    image: session.user.image || null,
    phone: session.user.phone || "",
    area: session.user.area || "",
    bio: session.user.bio || "",
  };

  return (
    <section className="mx-auto w-full max-w-6xl space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
      <ProfileHeader role={role} />
      {googleOAuthEnabled && <GoogleAccountLinkCard enabled linked={accounts.some((account) => account.providerId === "google")} status={googleLinkStatus} />}
      <ProfileForm profile={profile} role={role} />
    </section>
  );
}
