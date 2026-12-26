const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

// Hanya untuk tampilan. Untuk menghitung uang, pakai library desimal.
export const formatRupiah = (amount: string) => rupiah.format(Number(amount));

// Data outlet: kirim outlet.timezone. Langganan & invoice: biarkan default (WIB).
export const formatDateTime = (iso: string, timeZone = "Asia/Jakarta") =>
  new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(new Date(iso));

export const formatDate = (iso: string, timeZone = "Asia/Jakarta") =>
  new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeZone }).format(
    new Date(iso),
  );
