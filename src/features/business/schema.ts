import z from "zod";

const nullableText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Maksimal ${max} karakter`)
    .transform((v) => v || null);

export const updateBusinessSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama bisnis minimal 2 karakter")
    .max(100, "Nama bisnis maksimal 100 karakter"),
  legalName: nullableText(150),
  phone: nullableText(30),
  email: z
    .string()
    .trim()
    .pipe(z.union([z.literal(""), z.email("Format email tidak valid")]))
    .transform((v) => v || null),
  address: nullableText(500),
});

export type UpdateBusinessFormValues = z.input<typeof updateBusinessSchema>;
export type UpdateBusinessPayload = z.output<typeof updateBusinessSchema>;
