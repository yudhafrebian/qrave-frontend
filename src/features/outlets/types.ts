export interface Outlet {
  id: string;
  businessId: string;
  name: string;
  code: string;
  phone: string | null;
  address: string | null;
  timezone: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}
