import { api } from "@/lib/api";

export type BusinessRole = "OWNER" | "ADMIN";

export type OutletRole = "MANAGER" | "CASHIER" | "KITCHEN_STAFF";

export type BusinessSummary = {
  id: string;
  name: string;
  slug: string;
  suspended: boolean;
  role: BusinessRole | null;
  outlets: {
    id: string;
    name: string;
    code: string;
    role: OutletRole | null;
  }[];
};

export type Entitlement = {
  subscriptionId: string | null;
  status: "EXPIRED" | "PAST_DUE" | "ACTIVE" | null;
  currentPeriodEnd: string | null;
  graceEndsAt: string | null;
  plan: { code: string; name: string };
  limits: { maxOutlets: number | null; maxUsers: number | null };
  features: Record<string, boolean>;
};

export type BusinessDetail = {
  id: string;
  name: string;
  slug: string;
  legalName: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  active: boolean;
  suspendedAt: string | null;
  suspendReason: string | null;
  closedAt: string | null;
  createdAt: string;
  updatedAt: string;
  entitlement: Entitlement;
  myRole: BusinessRole;
};

export const getBusinesses = async (): Promise<BusinessSummary[]> => {
  const res = await api.get<{ data: BusinessSummary[] }>("/businesses");
  return res.data.data;
};

export const getBusinessById = async (
  businessId: string,
): Promise<BusinessDetail> => {
  const res = await api.get<{ data: BusinessDetail }>(
    `/businesses/${businessId}`,
  );
  return res.data.data;
};
