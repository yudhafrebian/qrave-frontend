"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api";
import { getErrorMessage } from "@/lib/server-error";
import { cn } from "@/lib/utils";

const TITLES: Record<string, string> = {
  not_found: "Data tidak ditemukan",
  forbidden: "Akses ditolak",
  plan_feature_unavailable: "Fitur belum tersedia",
  plan_limit_reached: "Kuota paket penuh",
  business_suspended: "Usaha dinonaktifkan",
  too_many_attempts: "Terlalu banyak percobaan",
};

const UPGRADE_CODES = ["plan_feature_unavailable", "plan_limit_reached"];

// Mengulang request tidak akan mengubah hasil untuk kode ini.
const NO_RETRY_CODES = [
  ...UPGRADE_CODES,
  "not_found",
  "forbidden",
  "business_suspended",
];

interface ErrorStateProps {
  error: unknown;
  onRetry?: () => void;
  /** Halaman langganan business yang sedang aktif. */
  upgradeHref?: string;
  className?: string;
}

export function ErrorState({
  error,
  onRetry,
  upgradeHref,
  className,
}: ErrorStateProps) {
  const code = error instanceof ApiError ? error.code : "";

  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center gap-3 p-6 text-center",
        code === "business_suspended" && "min-h-screen",
        className,
      )}
    >
      <h2 className="text-lg font-semibold">
        {TITLES[code] ?? "Terjadi kesalahan"}
      </h2>
      <p className="text-sm text-muted-foreground">{getErrorMessage(error)}</p>
      {upgradeHref && UPGRADE_CODES.includes(code) && (
        <Button asChild>
          <Link href={upgradeHref}>Upgrade paket</Link>
        </Button>
      )}
      {onRetry && !NO_RETRY_CODES.includes(code) && (
        <Button variant="outline" onClick={onRetry}>
          Coba lagi
        </Button>
      )}
    </div>
  );
}
