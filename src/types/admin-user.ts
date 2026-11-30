export type AdminUserRole = "customer" | "technician" | "admin";
export type AdminUserRoleFilter = AdminUserRole | "all";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: AdminUserRole;
  createdAt: string | null;
};

export type AdminUserCounts = {
  totalUsers: number;
  customers: number;
  technicians: number;
  admins: number;
};

export type AdminUsersPageData = {
  users: AdminUser[];
  currentUserId: string;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  counts: AdminUserCounts;
};
