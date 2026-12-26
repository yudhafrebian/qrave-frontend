import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiError } from "@/lib/api";

type Messages = Record<string, string>;

const DEFAULT_MESSAGE = "Terjadi kesalahan, coba lagi";

// Hanya kode umum. Kode khusus satu fitur dikirim lewat `messages`.
const COMMON_MESSAGES: Messages = {
  network_error: "Tidak bisa terhubung ke server, coba lagi",
  validation_failed: "Data yang diisi belum valid",
  too_many_attempts: "Terlalu banyak percobaan, coba lagi nanti",
  forbidden: "Kamu tidak punya akses",
  not_found: "Data tidak ditemukan",
  unauthenticated: "Sesi kamu berakhir, silakan login lagi",
  plan_feature_unavailable:
    "Fitur ini belum ada di paketmu. Upgrade paket untuk memakainya.",
  plan_limit_reached: "Kuota paketmu sudah penuh. Upgrade paket untuk menambah.",
  business_suspended: "Usaha ini dinonaktifkan. Hubungi dukungan Qrave.",
};

const FIELD_MESSAGES: Messages = {
  password_too_short: "Password minimal 12 karakter",
  password_too_long: "Password terlalu panjang",
  password_same_as_current: "Password baru harus berbeda dari yang lama",
};

// Untuk di mana saja: toast, halaman error, dialog.
export function getErrorMessage(error: unknown, messages: Messages = {}) {
  if (!(error instanceof ApiError)) return DEFAULT_MESSAGE;
  return messages[error.code] ?? COMMON_MESSAGES[error.code] ?? DEFAULT_MESSAGE;
}

// Khusus form: error field ke input-nya, sisanya ke errors.root.
export function setServerError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  options: { fields: Path<T>[]; messages?: Messages },
) {
  const serverFields = error instanceof ApiError ? error.fields : undefined;
  const matched = options.fields.filter((name) => serverFields?.[name]?.length);

  for (const name of matched) {
    const key = serverFields?.[name]?.[0] ?? "";
    setError(name, { message: FIELD_MESSAGES[key] ?? "Input tidak valid" });
  }

  if (matched.length === 0) {
    setError("root", { message: getErrorMessage(error, options.messages) });
  }
}
