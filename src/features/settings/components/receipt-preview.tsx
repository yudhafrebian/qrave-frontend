import { Button } from "@/components/ui/button";
import { useReceiptPreviewQuery } from "@/features/outlets";
import {
  type ReceiptSettingFormValues,
  type UpdateOutletReceiptSettingPayload,
  updateOutletReceiptSettingSchema,
} from "@/features/outlets/schema";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { printReceipt } from "@/lib/print-receipt";
import { getErrorMessage } from "@/lib/server-error";
import { Printer } from "lucide-react";
import { type Control, useWatch } from "react-hook-form";

interface ReceiptPreviewProps {
  outletId: string;
  control: Control<
    ReceiptSettingFormValues,
    unknown,
    UpdateOutletReceiptSettingPayload
  >;
}

const ReceiptPreview: React.FC<ReceiptPreviewProps> = ({
  outletId,
  control,
}) => {
  const values = useDebouncedValue(useWatch({ control }));

  // Isi form yang tidak valid tidak dikirim; preview terakhir tetap tampil.
  const parsed = updateOutletReceiptSettingSchema.safeParse(values);
  const { data, error, isPlaceholderData } = useReceiptPreviewQuery(outletId, parsed.data);

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium">Preview Struk</p>
        <Button
          type="button"
          variant="outline"
          disabled={!data || isPlaceholderData}
          onClick={() => data && printReceipt(data)}
        >
          <Printer /> Test print
        </Button>
      </div>
      <div className="overflow-x-auto rounded-md border bg-muted p-4">
        {data ? (
          <pre
            aria-label="Preview struk"
            className="mx-auto w-fit bg-white p-4 font-mono text-xs leading-normal text-black shadow-sm"
          >
            {data.text}
          </pre>
        ) : (
          <p className="text-sm text-muted-foreground">
            {error ? getErrorMessage(error) : "Memuat preview..."}
          </p>
        )}
      </div>
      <p className="text-xs text-muted-foreground">
        Item dan harga hanya contoh. Pajak dan service charge mengikuti
        pengaturan outlet ini.
      </p>
    </div>
  );
};

export default ReceiptPreview;
