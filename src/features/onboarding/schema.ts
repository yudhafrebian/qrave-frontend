import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Maksimal ${max} karakter`)
    .transform((v) => v || undefined);

export const businessSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama bisnis minimal 2 karakter")
    .max(100, "Nama bisnis maksimal 100 karakter"),
  legalName: optionalText(150),
  phone: optionalText(30),
  email: z
    .string()
    .trim()
    .pipe(z.union([z.literal(""), z.email("Format email tidak valid")]))
    .transform((v) => v || undefined),
  address: optionalText(500),
});

export const outletSchema = z.object({
  name: z.string().trim().min(1, "Nama outlet wajib diisi"),

  code: z
    .string()
    .trim()
    .min(2, "Kode outlet minimal 2 karakter")
    .max(20, "Kode outlet maksimal 20 karakter")
    .regex(/^[A-Z0-9-]+$/, "Gunakan huruf kapital, angka, dan tanda hubung"),

  timezone: z.string().default("Asia/Jakarta"),
});

export type BusinessFormValues = z.input<typeof businessSchema>;
export type BusinessValues = z.output<typeof businessSchema>;
export type OutletFormValues = z.input<typeof outletSchema>;
export type OutletValues = z.output<typeof outletSchema>;
