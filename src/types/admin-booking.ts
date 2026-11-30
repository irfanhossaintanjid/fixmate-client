import type { BookingStatus, PaymentStatus } from "@/lib/dashboard/types";

export type AdminBookingStatus = BookingStatus | "unknown";
export type AdminPaymentStatus = PaymentStatus | "unknown";
export type AdminBookingStatusFilter = BookingStatus | "all";

export type AdminBooking = {
  id: string;
  serviceTitle: string;
  serviceImage: string;
  customerName: string;
  customerEmail: string;
  technicianName: string;
  technicianEmail: string;
  preferredDate: string | null;
  status: AdminBookingStatus;
  paymentStatus: AdminPaymentStatus;
  amount: number | null;
};

export type AdminBookingCounts = Record<BookingStatus, number> & { all: number };

export type AdminBookingsPageData = {
  bookings: AdminBooking[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  counts: AdminBookingCounts;
};
