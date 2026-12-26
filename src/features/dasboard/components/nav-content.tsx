import {
  BookOpen,
  Calculator,
  ChartColumn,
  ChefHat,
  CreditCard,
  LayoutDashboard,
  LucideIcon,
  QrCode,
  Settings,
  Store,
  Tags,
  Users,
  Wallet,
} from "lucide-react";

export type DashboardRole =
  | "OWNER"
  | "ADMIN"
  | "MANAGER"
  | "CASHIER"
  | "KITCHEN_STAFF";

interface NavigationParams {
  businessId: string;
  outletId?: string;
  role: DashboardRole;
}

interface NavigationItem {
  label: string;
  url: string;
  icon: LucideIcon;
  exact?: boolean;
}

interface NavigationGroup {
  label: string;
  items: NavigationItem[];
}

export function getNavigationContent({
  businessId,
  outletId,
  role,
}: NavigationParams): NavigationGroup[] {
  const businessUrl = `/dashboard/b/${businessId}`;

  // Owner dan Admin business
  if (role === "OWNER" || role === "ADMIN") {
    return [
      {
        label: "Bisnis",
        items: [
          {
            label: "Ringkasan",
            url: businessUrl,
            icon: LayoutDashboard,
            exact: true,
          },
          {
            label: "Outlet",
            url: `${businessUrl}/outlets`,
            icon: Store,
          },
          {
            label: "Staf",
            url: `${businessUrl}/team`,
            icon: Users,
          },
        ],
      },
      {
        label: "Manajemen Menu",
        items: [
          {
            label: "Katalog",
            url: `${businessUrl}/catalog`,
            icon: BookOpen,
          },
          {
            label: "Harga & Menu",
            url: `${businessUrl}/menu`,
            icon: Tags,
          },
        ],
      },
      {
        label: "Bisnis & Keuangan",
        items: [
          {
            label: "Langganan",
            url: `${businessUrl}/subscription`,
            icon: CreditCard,
          },
          {
            label: "Saldo",
            url: `${businessUrl}/finance`,
            icon: Wallet,
          },
          {
            label: "Laporan",
            url: `${businessUrl}/reports`,
            icon: ChartColumn,
          },
        ],
      },
    ];
  }

  // Role staf outlet
  if (!outletId) return [];

  const outletUrl = `/outlets/${outletId}/manage`;

  if (role === "MANAGER") {
    return [
      {
        label: "Operasional",
        items: [
          {
            label: "Ringkasan Outlet",
            url: outletUrl,
            icon: LayoutDashboard,
            exact: true,
          },
          {
            label: "Menu & Harga",
            url: `${outletUrl}/menu`,
            icon: Tags,
          },
          {
            label: "Meja & QR",
            url: `${outletUrl}/tables`,
            icon: QrCode,
          },
          {
            label: "Staf",
            url: `${outletUrl}/team`,
            icon: Users,
          },
          {
            label: "Pengaturan Outlet",
            url: `${outletUrl}/settings`,
            icon: Settings,
          },
          {
            label: "Laporan",
            url: `${outletUrl}/reports`,
            icon: ChartColumn,
          },
        ],
      },
      {
        label: "Aplikasi",
        items: [
          {
            label: "Kasir (POS)",
            url: `/pos/${outletId}`,
            icon: Calculator,
          },
          {
            label: "Dapur (KDS)",
            url: `/kds/${outletId}`,
            icon: ChefHat,
          },
        ],
      },
    ];
  }

  if (role === "CASHIER") {
    return [
      {
        label: "Aplikasi",
        items: [
          {
            label: "Kasir (POS)",
            url: `/pos/${outletId}`,
            icon: Calculator,
          },
        ],
      },
    ];
  }

  if (role === "KITCHEN_STAFF") {
    return [
      {
        label: "Aplikasi",
        items: [
          {
            label: "Dapur (KDS)",
            url: `/kds/${outletId}`,
            icon: ChefHat,
          },
        ],
      },
    ];
  }

  return [];
}
