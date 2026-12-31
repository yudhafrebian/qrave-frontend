import z from "zod";

export type ChargeInput =
  | { mode: "NONE" }
  | { mode: "INCLUDED" | "ADDED"; name: string; rate: number };

const chargeFormSchema = z
  .object({
    mode: z.enum(["NONE", "INCLUDED", "ADDED"]),
    name: z.string().trim(),
    rate: z.string().trim(),
  })
  .superRefine((v, ctx) => {
    if (v.mode === "NONE") return;

    if (!v.name || v.name.length > 50) {
      ctx.addIssue({
        code: "custom",
        path: ["name"],
        message: v.name ? "Nama maksimal 50 karakter" : "Nama wajib diisi",
      });
    }

    const rate = Number(v.rate);
    if (!/^\d+(\.\d{1,2})?$/.test(v.rate) || rate <= 0 || rate > 100) {
      ctx.addIssue({
        code: "custom",
        path: ["rate"],
        message: "Isi 0,01 sampai 100, maksimal 2 angka desimal",
      });
    }
  })
  .transform(
    (v): ChargeInput =>
      v.mode === "NONE"
        ? { mode: "NONE" }
        : { mode: v.mode, name: v.name, rate: Number(v.rate) },
  );

export const updateOutletChargeSettingSchema = z.object({
  tax: chargeFormSchema,
  serviceCharge: chargeFormSchema,
});

export type ChargeFormValues = z.input<typeof updateOutletChargeSettingSchema>;
export type UpdateOutletChargeSettingPayload = z.output<
  typeof updateOutletChargeSettingSchema
>;

const nullableText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Maksimal ${max} karakter`)
    .transform((v) => v || null);

export const updateOutletSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama outlet minimal 2 karakter")
    .max(100, "Nama outlet maksimal 100 karakter"),
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(
      /^[A-Z0-9-]{2,20}$/,
      "2-20 karakter: huruf, angka, atau tanda hubung",
    ),
  phone: nullableText(30),
  address: nullableText(500),
  timezone: z.string().min(1, "Zona waktu wajib dipilih"),
});

export type UpdateOutletFormValues = z.input<typeof updateOutletSchema>;
export type UpdateOutletPayload = z.output<typeof updateOutletSchema>;

export const updateOutletReceiptSettingSchema = z.object({
  header: nullableText(300),
  footer: nullableText(300),
  taxId: nullableText(40),
  paperWidth: z.enum(["58", "80"]).transform(Number),
});

export type ReceiptSettingFormValues = z.input<
  typeof updateOutletReceiptSettingSchema
>;
export type UpdateOutletReceiptSettingPayload = z.output<
  typeof updateOutletReceiptSettingSchema
>;

export const outletSchema = z.object({
  name: z.string().trim().min(1, "Nama outlet wajib diisi"),
  address: nullableText(500),
  phone: nullableText(30),
  code: z
    .string()
    .trim()
    .min(2, "Kode outlet minimal 2 karakter")
    .max(20, "Kode outlet maksimal 20 karakter")
    .regex(/^[A-Z0-9-]+$/, "Gunakan huruf kapital, angka, dan tanda hubung"),

  timezone: z.string().default("Asia/Jakarta"),
});

export type OutletFormValues = z.input<typeof outletSchema>;
export type OutletValues = z.output<typeof outletSchema>;
