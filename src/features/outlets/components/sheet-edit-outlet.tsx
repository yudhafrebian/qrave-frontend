import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Outlet, SheetMode } from "../types";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUpdateOutletMutation } from "../api/outlets.mutation";
import {
  UpdateOutletFormValues,
  UpdateOutletPayload,
  updateOutletSchema,
} from "../schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ApiError } from "@/lib/api";
import { setServerError } from "@/lib/server-error";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useEffect } from "react";
import { Spinner } from "@/components/ui/spinner";

interface SheetEditOutletProps {
  open: boolean;
  outlet: Outlet;
  onOpenChange: (open: boolean) => void;
}

const toFormValues = (outlet: Outlet): UpdateOutletFormValues => ({
  name: outlet.name ?? "",
  code: outlet.code ?? "",
  phone: outlet.phone ?? "",
  address: outlet.address ?? "",
  timezone: outlet.timezone,
});

const SheetEditOutlet: React.FC<SheetEditOutletProps> = (props) => {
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
    values: toFormValues(props.outlet),
  });

  const onSubmit = (payload: UpdateOutletPayload) => {
    mutate(
      { outletId: props.outlet.id, payload },
      {
        onSuccess: () => props.onOpenChange(false),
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

  useEffect(() => {
    if (!props.open) {
      reset(toFormValues(props.outlet));
    }
  }, [props.open, props.outlet, reset]);

  return (
    <Sheet open={props.open} onOpenChange={props.onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit Outlet</SheetTitle>
          <SheetDescription>
            Perbarui informasi outlet yang sudah ada.
          </SheetDescription>
        </SheetHeader>
        <Separator />

        <form
          id="edit-outlet-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <FieldSet disabled={isPending}>
            <FieldGroup className="px-6 pt-4">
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
                      disabled={isPending}
                    >
                      <SelectTrigger id="outlet-timezone">
                        <SelectValue placeholder="Pilih zona waktu" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Jakarta">
                          WIB - Jakarta
                        </SelectItem>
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

            <FieldGroup className="px-6 pb-4">
              <Field data-invalid={!!errors.address}>
                <FieldLabel htmlFor="outlet-address">Alamat Outlet</FieldLabel>
                <Textarea id="outlet-address" {...register("address")} />
                <FieldError errors={[errors.address]} />
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldError errors={[errors.root]} />
        </form>
        <SheetFooter>
          <div className="flex gap-4 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => props.onOpenChange(false)}
            >
              Batal
            </Button>
            <Button type="submit" form="edit-outlet-form" disabled={isPending}>
              {isPending && <Spinner />}
              {isPending ? "Menyimpan..." : "Simpan Perubahan"}
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default SheetEditOutlet;
