export type AdminServiceApprovalStatus = "pending" | "approved" | "rejected";
export type AdminServiceStatusFilter = AdminServiceApprovalStatus | "all";

export type AdminService = {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  basePrice: number;
  serviceMode: string;
  serviceArea: string;
  technicianName: string;
  technicianEmail: string;
  technicianImage: string;
  approvalStatus: AdminServiceApprovalStatus;
  isAvailable: boolean;
  createdAt: string | null;
};

export type AdminServiceCounts = {
  totalServices: number;
  pending: number;
  approved: number;
  rejected: number;
};

export type AdminServicesPageData = {
  services: AdminService[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  counts: AdminServiceCounts;
};
