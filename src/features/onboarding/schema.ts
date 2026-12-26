import { z } from "zod";

export const businessSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama bisnis minimal 2 karakter")
    .max(100, "Nama bisnis maksimal 100 karakter"),

  legalName: z.string().optional(),

  phone: z.string().optional(),

  email: z
    .union([z.literal(""), z.string().email("Format email tidak valid")])
    .optional(),

  address: z.string().optional(),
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

export type BusinessValues = z.infer<typeof businessSchema>;
export type OutletFormValues = z.input<typeof outletSchema>;
export type OutletValues = z.output<typeof outletSchema>;
