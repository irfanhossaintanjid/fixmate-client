export type AdminTransaction = {
  id: string;
  customerName?: string | null;
  technicianName?: string | null;
  serviceTitle?: string | null;
  amount: number;
  transactionId: string;
  paymentStatus: "paid" | "unpaid";
  paidAt?: string | null;
};

export type AdminPaymentsSummary = {
  totalRevenue: number;
  count: number;
  averageAmount: number;
};

export type AdminPaymentsResponse = {
  payments: AdminTransaction[];
  summary: AdminPaymentsSummary;
};
