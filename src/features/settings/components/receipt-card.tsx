"use client";
import ReceiptPreview from "./receipt-preview";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BusinessDetail } from "@/features/business";
import {
  type OutletReceiptSetting,
  useGetOutletReceiptSetting,
  useGetOutletsQuery,
  useUpdateOutletReceiptSettingMutation,
} from "@/features/outlets";
import {
  type ReceiptSettingFormValues,
  type UpdateOutletReceiptSettingPayload,
  updateOutletReceiptSettingSchema,
} from "@/features/outlets/schema";
import { getErrorMessage, setServerError } from "@/lib/server-error";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

const toFormValues = (
  setting: OutletReceiptSetting,
): ReceiptSettingFormValues => ({
  header: setting.header ?? "",
  footer: setting.footer ?? "",
  taxId: setting.taxId ?? "",
  paperWidth: setting.paperWidth === 80 ? "80" : "58",
});

interface ReceiptFormProps {
  outletId: string;
  setting: OutletReceiptSetting;
  isEditable: boolean;
  onEditableChange: (value: boolean) => void;
}

const ReceiptForm: React.FC<ReceiptFormProps> = ({
  outletId,
  setting,
  isEditable,
  onEditableChange,
}) => {
  const { mutate, isPending } = useUpdateOutletReceiptSettingMutation();

  const {
    register,
    reset,
    control,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<
    ReceiptSettingFormValues,
    unknown,
    UpdateOutletReceiptSettingPayload
  >({
    resolver: zodResolver(updateOutletReceiptSettingSchema),
    values: toFormValues(setting),
  });

  const onSubmit = (payload: UpdateOutletReceiptSettingPayload) => {
    mutate(
      { outletId, payload },
      {
        onSuccess: () => onEditableChange(false),
        onError: (error) =>
          setServerError(error, setError, {
            fields: ["header", "footer", "taxId", "paperWidth"],
          }),
      },
    );
  };

  const handleCancel = () => {
    reset(toFormValues(setting));
    onEditableChange(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <FieldSet disabled={!isEditable || isPending}>
          <FieldGroup className="grid grid-cols-2">
            <Field data-invalid={!!errors.paperWidth}>
              <FieldLabel htmlFor="receipt-paper-width">
                Lebar Kertas
              </FieldLabel>
              <Controller
                name="paperWidth"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={!isEditable || isPending}
                  >
                    <SelectTrigger id="receipt-paper-width">
                      <SelectValue placeholder="Pilih lebar kertas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="58">58 mm</SelectItem>
                      <SelectItem value="80">80 mm</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              <FieldDescription>
                Sesuaikan dengan kertas printer di outlet ini.
              </FieldDescription>
              <FieldError errors={[errors.paperWidth]} />
            </Field>

            <Field data-invalid={!!errors.taxId}>
              <FieldLabel htmlFor="receipt-tax-id">NPWP (opsional)</FieldLabel>
              <Input
                id="receipt-tax-id"
                placeholder="01.234.567.8-901.000"
                {...register("taxId")}
              />
              <FieldError errors={[errors.taxId]} />
            </Field>
          </FieldGroup>

          <FieldGroup>
            <Field data-invalid={!!errors.header}>
              <FieldLabel htmlFor="receipt-header">
                Teks Atas (opsional)
              </FieldLabel>
              <Textarea
                id="receipt-header"
                placeholder="Buka 08.00-22.00"
                {...register("header")}
              />
              <FieldDescription>
                Nama bisnis, nama outlet, alamat, dan telepon sudah tercetak
                otomatis.
              </FieldDescription>
              <FieldError errors={[errors.header]} />
            </Field>

            <Field data-invalid={!!errors.footer}>
              <FieldLabel htmlFor="receipt-footer">
                Teks Bawah (opsional)
              </FieldLabel>
              <Textarea
                id="receipt-footer"
                placeholder="Terima kasih!"
                {...register("footer")}
              />
              <FieldError errors={[errors.footer]} />
            </Field>
          </FieldGroup>
        </FieldSet>

        <FieldError errors={[errors.root]} />

        <div className="mt-4 flex gap-2">
          {!isEditable ? (
            <Button type="button" onClick={() => onEditableChange(true)}>
              <Edit /> Ubah pengaturan
            </Button>
          ) : (
            <>
              <Button
                type="button"
                variant="destructive"
                onClick={handleCancel}
                disabled={isPending}
              >
                Batal
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Menyimpan..." : "Simpan perubahan"}
              </Button>
            </>
          )}
        </div>
      </form>

      <ReceiptPreview outletId={outletId} control={control} />
    </div>
  );
};

interface ReceiptCardProps {
  business: BusinessDetail | undefined;
}

const ReceiptCard: React.FC<ReceiptCardProps> = ({ business }) => {
  const [selectedOutletId, setSelectedOutletId] = useState("");
  const [isEditable, setIsEditable] = useState(false);

  const outletsQuery = useGetOutletsQuery(business?.id ?? "");

  // Backend menjawab 404 untuk outlet nonaktif, jadi tidak ditampilkan di sini.
  const outlets = outletsQuery.data?.filter((outlet) => outlet.active);
  const selectedOutlet =
    outlets?.find((outlet) => outlet.id === selectedOutletId) ?? outlets?.[0];

  const settingQuery = useGetOutletReceiptSetting(selectedOutlet?.id ?? "");
  const setting = settingQuery.data;

  const error =
    (!outlets && outletsQuery.error) || (!setting && settingQuery.error);
  const isLoading = outletsQuery.isLoading || settingQuery.isLoading;

  if (!business) return null;

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Pengaturan Struk</CardTitle>
        <CardDescription className="flex items-center gap-4">
          Pilih Outlet:
          <Select
            value={selectedOutlet?.id ?? ""}
            onValueChange={setSelectedOutletId}
            disabled={!outlets?.length || isEditable}
          >
            <SelectTrigger>
              <SelectValue placeholder="Pilih Outlet" />
            </SelectTrigger>
            <SelectContent>
              {outlets?.map((outlet) => (
                <SelectItem key={outlet.id} value={outlet.id}>
                  {outlet.name} ({outlet.code})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <p className="text-sm text-muted-foreground">
            Memuat pengaturan struk...
          </p>
        )}

        {error && (
          <p className="text-sm text-destructive">{getErrorMessage(error)}</p>
        )}

        {outlets?.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Belum ada outlet aktif.
          </p>
        )}

        {selectedOutlet && setting && (
          <ReceiptForm
            key={selectedOutlet.id}
            outletId={selectedOutlet.id}
            setting={setting}
            isEditable={isEditable}
            onEditableChange={setIsEditable}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default ReceiptCard;
