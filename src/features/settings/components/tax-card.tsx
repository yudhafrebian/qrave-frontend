"use client";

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
  FieldLegend,
  FieldSeparator,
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
import {
  useGetOutletChargeSetting,
  useGetOutletsQuery,
  useUpdateOutletChargeSettingMutation,
} from "@/features/outlets";
import {  OutletChargeSetting } from "@/features/outlets/types";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { Edit } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BusinessDetail } from "@/features/business";
import {
  ChargeFormValues,
  UpdateOutletChargeSettingPayload,
  updateOutletChargeSettingSchema,
} from "@/features/outlets/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { setServerError } from "@/lib/server-error";

interface TaxCardProps {
  business: BusinessDetail | undefined;
}

const defaultValues: ChargeFormValues = {
  tax: {
    mode: "NONE",
    name: "",
    rate: "0",
  },
  serviceCharge: {
    mode: "NONE",
    name: "",
    rate: "0",
  },
};

const mapChargeToForm = (charge: OutletChargeSetting): ChargeFormValues => ({
  tax: {
    mode: charge.taxMode,
    name: charge.taxName ?? "",
    rate: charge.taxRate,
  },
  serviceCharge: {
    mode: charge.serviceChargeMode,
    name: charge.serviceChargeName ?? "",
    rate: charge.serviceChargeRate,
  },
});

const TaxCard: React.FC<TaxCardProps> = ({ business }) => {
  const [selectedOutletId, setSelectedOutletId] = useState("");
  const [isEditable, setIsEditable] = useState(false);

  const { data: outlets, isPending: isPendingOutlets } = useGetOutletsQuery(
    business?.id ?? "",
  );

  const { data: charge, isPending: isPendingCharge } =
    useGetOutletChargeSetting(selectedOutletId);

  const { mutate, isPending: isSaving } =
    useUpdateOutletChargeSettingMutation();

  const {
    register,
    reset,
    control,
    watch,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<ChargeFormValues, unknown, UpdateOutletChargeSettingPayload>({
    resolver: zodResolver(updateOutletChargeSettingSchema),
    defaultValues,
  });

  const onSubmit = (payload: UpdateOutletChargeSettingPayload) => {
    mutate(
      {
        outletId: selectedOutletId,
        payload,
      },
      {
        onSuccess: () => setIsEditable(false),
        onError: (error) => setServerError(error, setError, { fields: [] }),
      },
    );
  };

  const taxMode = watch("tax.mode");
  const serviceChargeMode = watch("serviceCharge.mode");

  // Pastikan outlet yang dipilih masih tersedia.
  useEffect(() => {
    if (!outlets?.length) {
      setSelectedOutletId("");
      return;
    }

    const selectedOutletExists = outlets.some(
      (outlet) => outlet.id === selectedOutletId,
    );

    if (!selectedOutletExists) {
      setSelectedOutletId(outlets[0].id);
    }
  }, [outlets, selectedOutletId]);

  // Isi form setelah data charge setting berhasil dimuat.
  useEffect(() => {
    if (!charge) return;

    reset(mapChargeToForm(charge));
    setIsEditable(false);
  }, [charge, reset]);

  // Reset form ke data terakhir dari API.
  const handleCancel = () => {
    if (charge) {
      reset(mapChargeToForm(charge));
    }

    setIsEditable(false);
  };

  const selectedOutlet = outlets?.find(
    (outlet) => outlet.id === selectedOutletId,
  );

  if (!business) return null;

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Pajak & Service Charge</CardTitle>
        <CardDescription className="flex items-center gap-4">
          Pilih Outlet:
          <Select
            value={selectedOutletId}
            onValueChange={setSelectedOutletId}
            disabled={isPendingOutlets || isEditable}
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
        {!isPendingOutlets && !outlets?.length && (
          <p className="text-sm text-muted-foreground">
            Belum ada outlet yang terdaftar.
          </p>
        )}

        {selectedOutlet && (
          <>
            {isPendingCharge ? (
              <p className="text-sm text-muted-foreground">
                Memuat pengaturan charge...
              </p>
            ) : !charge ? (
              <p className="text-sm text-muted-foreground">
                Gagal memuat pengaturan charge outlet.
              </p>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <FieldGroup>
                  {/* TAX */}
                  <FieldSet disabled={!isEditable}>
                    <FieldLegend className="flex gap-2">
                      Pajak Restoran{" "}
                      <Badge
                        variant={
                          charge.taxMode !== "NONE" ? "default" : "destructive"
                        }
                      >
                        {charge.taxMode !== "NONE" ? "Aktif" : "Tidak Aktif"}
                      </Badge>
                    </FieldLegend>

                    <FieldDescription>
                      Atur jenis penerapan dan tarif pajak untuk outlet ini.
                    </FieldDescription>

                    <FieldGroup className="grid grid-cols-2">
                      <Field>
                        <FieldLabel>Mode Pajak</FieldLabel>

                        <Controller
                          name="tax.mode"
                          control={control}
                          render={({ field }) => (
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                              disabled={!isEditable}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih mode" />
                              </SelectTrigger>

                              <SelectContent>
                                <SelectItem value="NONE">
                                  Tidak ada pajak
                                </SelectItem>
                                <SelectItem value="INCLUDED">
                                  Termasuk harga
                                </SelectItem>
                                <SelectItem value="ADDED">
                                  Ditambahkan ke harga
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          )}
                        />
                      </Field>

                      <Field data-invalid={!!errors.tax?.name}>
                        <FieldLabel>Nama Pajak</FieldLabel>
                        <Input
                          {...register("tax.name")}
                          placeholder="Contoh: PB1"
                          disabled={!isEditable || taxMode === "NONE"}
                        />
                        <FieldError errors={[errors.tax?.name]} />
                      </Field>

                      <Field data-invalid={!!errors.tax?.rate}>
                        <FieldLabel>Persentase Pajak (%)</FieldLabel>
                        <Input
                          {...register("tax.rate")}
                          type="number"
                          min="0.01"
                          max="100"
                          step="0.01"
                          placeholder="Contoh: 10"
                          disabled={!isEditable || taxMode === "NONE"}
                        />
                        <FieldError errors={[errors.tax?.rate]} />
                        <FieldDescription>
                          Masukkan nilai antara 0 hingga 100.
                        </FieldDescription>
                      </Field>
                    </FieldGroup>
                  </FieldSet>

                  <FieldSeparator />

                  {/* SERVICE CHARGE */}
                  <FieldSet disabled={!isEditable}>
                    <FieldLegend className=" flex gap-2">
                      Service Charge
                      <Badge
                        variant={
                          charge.serviceChargeMode !== "NONE"
                            ? "default"
                            : "destructive"
                        }
                      >
                        {charge.serviceChargeMode !== "NONE"
                          ? "Aktif"
                          : "Tidak Aktif"}
                      </Badge>
                    </FieldLegend>

                    <FieldDescription>
                      Atur biaya layanan untuk transaksi di outlet ini.
                    </FieldDescription>

                    <FieldGroup className="grid grid-cols-2">
                      <Field>
                        <FieldLabel>Mode Service Charge</FieldLabel>

                        <Controller
                          name="serviceCharge.mode"
                          control={control}
                          render={({ field }) => (
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                              disabled={!isEditable}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih mode" />
                              </SelectTrigger>

                              <SelectContent>
                                <SelectItem value="NONE">
                                  Tidak ada service charge
                                </SelectItem>
                                <SelectItem value="INCLUDED">
                                  Termasuk harga
                                </SelectItem>
                                <SelectItem value="ADDED">
                                  Ditambahkan ke harga
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          )}
                        />
                      </Field>

                      <Field data-invalid={!!errors.serviceCharge?.name}>
                        <FieldLabel>Nama Service Charge</FieldLabel>
                        <Input
                          {...register("serviceCharge.name")}
                          placeholder="Contoh: Service Charge"
                          disabled={!isEditable || serviceChargeMode === "NONE"}
                        />
                        <FieldError errors={[errors.serviceCharge?.name]} />
                      </Field>

                      <Field data-invalid={!!errors.serviceCharge?.rate}>
                        <FieldLabel>Persentase Service Charge (%)</FieldLabel>
                        <Input
                          {...register("serviceCharge.rate")}
                          type="number"
                          min="0.01"
                          max="100"
                          step="0.01"
                          placeholder="Contoh: 5"
                          disabled={!isEditable || serviceChargeMode === "NONE"}
                        />
                        <FieldError errors={[errors.serviceCharge?.rate]} />
                        <FieldDescription>
                          Masukkan nilai antara 0 hingga 100.
                        </FieldDescription>
                      </Field>
                    </FieldGroup>
                  </FieldSet>
                </FieldGroup>

                <FieldError errors={[errors.root]} />

                <div className="mt-4 flex gap-2">
                  {!isEditable ? (
                    <Button type="button" onClick={() => setIsEditable(true)}>
                      <Edit />
                      Ubah pengaturan
                    </Button>
                  ) : (
                    <>
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={handleCancel}
                        disabled={isSaving}
                      >
                        Batal
                      </Button>

                      <Button type="submit" disabled={isSaving}>
                        {isSaving ? "Menyimpan..." : "Simpan perubahan"}
                      </Button>
                    </>
                  )}
                </div>
              </form>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default TaxCard;
