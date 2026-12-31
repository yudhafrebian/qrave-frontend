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

export type ChargeMode = "NONE" | "INCLUDED" | "ADDED";

export interface OutletChargeSetting {
  id: string;
  outletId: string;

  taxMode: ChargeMode;
  taxName: string | null;
  taxRate: string;

  serviceChargeMode: ChargeMode;
  serviceChargeName: string | null;
  serviceChargeRate: string;

  effectiveFrom: string;
  effectiveUntil: string | null;

  createdAt: string;
  updatedAt: string;
}

export type PaperWidth = 58 | 80;

export interface OutletReceiptSetting {
  header: string | null;
  footer: string | null;
  paperWidth: PaperWidth;
  taxId: string | null;
  charsPerLine: number;
}

export interface ReceiptPreview {
  text: string;
  paperWidth: PaperWidth;
  charsPerLine: number;
}

export type SheetMode = "detail" | "edit" | "create" | null