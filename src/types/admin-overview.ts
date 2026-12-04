export type AdminOverviewBookingStatus =
  | "requested"
  | "accepted"
  | "in-progress"
  | "completed"
  | "rejected"
  | "cancelled";

export type AdminOverviewData = {
  totalUsers: number;
  totalTechnicians: number;
  pendingServices: number;
  totalBookings: number;
  bookingsByStatus: Array<{
    status: AdminOverviewBookingStatus;
    count: number;
  }>;
  monthlyRevenue: Array<{
    month: string;
    revenue: number;
  }>;
  pendingServicePreview: Array<{
    id: string;
    title: string;
    technicianName: string;
    category: string;
    basePrice: number;
  }>;
};
