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
  type Outlet,
  useGetOutletsQuery,
  useUpdateOutletMutation,
} from "@/features/outlets";
import {
  type UpdateOutletFormValues,
  type UpdateOutletPayload,
  updateOutletSchema,
} from "@/features/outlets/schema";
import { ApiError } from "@/lib/api";
import { getErrorMessage, setServerError } from "@/lib/server-error";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

const toFormValues = (outlet: Outlet): UpdateOutletFormValues => ({
  name: outlet.name,
  code: outlet.code,
  phone: outlet.phone ?? "",
  address: outlet.address ?? "",
  timezone: outlet.timezone,
});

interface OutletFormProps {
  outlet: Outlet;
  isEditable: boolean;
  onEditableChange: (value: boolean) => void;
}

const OutletForm: React.FC<OutletFormProps> = ({
  outlet,
  isEditable,
  onEditableChange,
}) => {
  const { mutate, isPending } = useUpdateOutletMutation();

  const {
    register,
    reset,
    control,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateOutletFormValues, unknown, UpdateOutletPayload>({
    resolver: zodResolver(updateOutletSchema),
    // Form otomatis mengikuti data terbaru, tanpa useEffect + reset.
    values: toFormValues(outlet),
  });

  const onSubmit = (payload: UpdateOutletPayload) => {
    mutate(
      { outletId: outlet.id, payload },
      {
        onSuccess: () => onEditableChange(false),
        onError: (error) => {
          if (error instanceof ApiError && error.code === "conflict") {
            setError("code", { message: "Kode outlet sudah dipakai" });
            return;
          }
          setServerError(error, setError, {
            fields: ["name", "code", "phone", "address", "timezone"],
          });
        },
      },
    );
  };

  const handleCancel = () => {
    reset(toFormValues(outlet));
    onEditableChange(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldSet className="w-3/4" disabled={!isEditable || isPending}>
        <FieldGroup className="grid grid-cols-2">
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="outlet-name">Nama Outlet</FieldLabel>
            <Input id="outlet-name" {...register("name")} />
            <FieldError errors={[errors.name]} />
          </Field>

          <Field data-invalid={!!errors.code}>
            <FieldLabel htmlFor="outlet-code">Kode Outlet</FieldLabel>
            <Input id="outlet-code" {...register("code")} />
            <FieldError errors={[errors.code]} />
          </Field>

          <Field data-invalid={!!errors.phone}>
            <FieldLabel htmlFor="outlet-phone">Nomor Telepon</FieldLabel>
            <Input id="outlet-phone" {...register("phone")} />
            <FieldError errors={[errors.phone]} />
          </Field>

          <Field data-invalid={!!errors.timezone}>
            <FieldLabel htmlFor="outlet-timezone">Zona Waktu</FieldLabel>
            <Controller
              name="timezone"
              control={control}
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={!isEditable || isPending}
                >
                  <SelectTrigger id="outlet-timezone">
                    <SelectValue placeholder="Pilih zona waktu" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Asia/Jakarta">WIB - Jakarta</SelectItem>
                    <SelectItem value="Asia/Makassar">
                      WITA - Makassar
                    </SelectItem>
                    <SelectItem value="Asia/Jayapura">
                      WIT - Jayapura
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            <FieldError errors={[errors.timezone]} />
          </Field>
        </FieldGroup>

        <FieldGroup>
          <Field data-invalid={!!errors.address}>
            <FieldLabel htmlFor="outlet-address">Alamat Outlet</FieldLabel>
            <Textarea id="outlet-address" {...register("address")} />
            <FieldError errors={[errors.address]} />
          </Field>
        </FieldGroup>
      </FieldSet>

      <FieldError errors={[errors.root]} />

      <div className="mt-4 flex gap-2">
        {!isEditable ? (
          <Button
            type="button"
            onClick={() => onEditableChange(true)}
            disabled={!outlet.active}
          >
            <Edit /> Ubah data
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
  );
};

interface OutletInfoCardProps {
  business: BusinessDetail | undefined;
}

const OutletInfoCard: React.FC<OutletInfoCardProps> = ({ business }) => {
  const [selectedOutletId, setSelectedOutletId] = useState("");
  const [isEditable, setIsEditable] = useState(false);

  const {
    data: outlets,
    isPending,
    error,
  } = useGetOutletsQuery(business?.id ?? "");

  // Belum memilih, atau outlet pilihan sudah tidak ada: pakai yang pertama.
  const selectedOutlet =
    outlets?.find((outlet) => outlet.id === selectedOutletId) ?? outlets?.[0];

  if (!business) return null;

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Informasi Per Outlet</CardTitle>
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
        {isPending && (
          <p className="text-sm text-muted-foreground">Memuat outlet...</p>
        )}

        {error && !outlets && (
          <p className="text-sm text-destructive">{getErrorMessage(error)}</p>
        )}

        {outlets?.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Belum ada outlet yang terdaftar.
          </p>
        )}

        {selectedOutlet && (
          <OutletForm
            key={selectedOutlet.id}
            outlet={selectedOutlet}
            isEditable={isEditable}
            onEditableChange={setIsEditable}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default OutletInfoCard;
