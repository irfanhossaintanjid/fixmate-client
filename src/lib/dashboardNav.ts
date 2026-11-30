import { BriefcaseBusiness, ClipboardCheck, ClipboardList, CreditCard, LayoutDashboard, Plus, UserRound, Users, Wrench } from "lucide-react";
import type { UserRole } from "@/lib/roles";

export const dashboardNav = {
  customer: [
    { label: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
    { label: "My Bookings", href: "/dashboard/customer/bookings", icon: Wrench },
    { label: "Payment History", href: "/dashboard/customer/payments", icon: CreditCard },
    { label: "Update Profile", href: "/dashboard/profile", icon: UserRound },
  ],
  technician: [
    { label: "Overview", href: "/dashboard/technician", icon: LayoutDashboard },
    { label: "Add a Service", href: "/dashboard/technician/add-service", icon: Plus },
    { label: "My Services", href: "/dashboard/technician/my-services", icon: BriefcaseBusiness },
    { label: "Manage Requests", href: "/dashboard/technician/requests", icon: ClipboardList },
    { label: "Update Profile", href: "/dashboard/profile", icon: UserRound },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Manage Users", href: "/dashboard/admin/users", icon: Users },
    { label: "Service Approval", href: "/dashboard/admin/services", icon: ClipboardCheck },
    { label: "All Bookings", href: "/dashboard/admin/bookings", icon: ClipboardList },
    { label: "Transactions", href: "/dashboard/admin/transactions", icon: CreditCard },
    { label: "Update Profile", href: "/dashboard/profile", icon: UserRound },
  ],
} satisfies Record<UserRole, { label: string; href: string; icon: typeof LayoutDashboard }[]>;
