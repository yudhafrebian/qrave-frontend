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
  FieldDescription,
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
import {
  useCreateOutletMutation,
  useUpdateOutletMutation,
} from "../api/outlets.mutation";
import {
  OutletFormValues,
  outletSchema,
  OutletValues,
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
import { useBusiness } from "@/features/business";

interface SheetCreateOutletProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const toFormValues = (outlet: Outlet): UpdateOutletFormValues => ({
  name: outlet.name ?? "",
  code: outlet.code ?? "",
  phone: outlet.phone ?? "",
  address: outlet.address ?? "",
  timezone: outlet.timezone,
});

const SheetCreateOutlet: React.FC<SheetCreateOutletProps> = (props) => {
  const { mutate, isPending } = useCreateOutletMutation();
  const { businessId } = useBusiness();

  const {
    register,
    handleSubmit,
    control,
    setError,
    reset,
    formState: { errors },
  } = useForm<OutletFormValues, unknown, OutletValues>({
    resolver: zodResolver(outletSchema),
    defaultValues: {
      name: "",
      code: "",
      timezone: "Asia/Jakarta",
    },
  });

  const onSubmit = (payload: OutletValues) => {
    mutate(
      { businessId: businessId, payload },
      {
        onSuccess: () => props.onOpenChange(false),
        onError: (error) => {
          if (error instanceof ApiError && error.code === "conflict") {
            setError("code", { message: "Kode outlet sudah dipakai" });
            return;
          }
          setServerError(error, setError, {
            fields: ["name", "code", "timezone", "address", "phone"],
          });
        },
      },
    );
  };

  useEffect(() => {
    if (!props.open) {
      reset();
    }
  }, [props.open, reset]);

  return (
    <Sheet open={props.open} onOpenChange={props.onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Buat Outlet</SheetTitle>
        </SheetHeader>
        <Separator />
        <div className="flex flex-col gap-2 px-6 py-4">
          <form
            id="edit-outlet-form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <FieldSet>
              <FieldGroup>
                <Field data-invalid={!!errors.name}>
                  <FieldLabel>Nama Outlet</FieldLabel>
                  <Input
                    id="name"
                    {...register("name")}
                    aria-invalid={!!errors.name}
                    placeholder="Kopi Senja Surabaya"
                  />
                  <FieldError errors={[errors.name]} />
                </Field>

                <Field data-invalid={!!errors.phone}>
                  <FieldLabel>
                    Nomor Telepon{" "}
                    <span className="text-muted-foreground">(Opsional)</span>
                  </FieldLabel>
                  <Input
                    id=".phone"
                    {...register("phone")}
                    aria-invalid={!!errors.phone}
                  />
                  <FieldError errors={[errors.phone]} />
                </Field>

                <Field data-invalid={!!errors.code}>
                  <FieldLabel>Kode Outlet</FieldLabel>
                  <Input
                    id="code"
                    {...register("code")}
                    aria-invalid={!!errors.code}
                    placeholder="SBY-01"
                  />
                  <FieldDescription>
                    Kode unik untuk mengidentifikasi outlet. Gunakan format
                    seperti SBY-01.
                  </FieldDescription>
                  <FieldError errors={[errors.code]} />
                </Field>

                <Field data-invalid={!!errors.timezone}>
                  <FieldLabel>Zona Waktu</FieldLabel>
                  <Controller
                    name="timezone"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger
                          id="timezone"
                          aria-invalid={!!errors.timezone}
                        >
                          <SelectValue placeholder="Pilih zona waktu" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Asia/Jakarta">
                            WIB (UTC+7) - Jakarta
                          </SelectItem>

                          <SelectItem value="Asia/Makassar">
                            WITA (UTC+8) - Makassar
                          </SelectItem>

                          <SelectItem value="Asia/Jayapura">
                            WIT (UTC+9) - Jayapura
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </Field>

                <Field data-invalid={!!errors.address}>
                  <FieldLabel htmlFor="outlet-address">
                    Alamat Outlet{" "}
                    <span className="text-muted-foreground">(Opsional)</span>
                  </FieldLabel>
                  <Textarea id="outlet-address" {...register("address")} />
                  <FieldError errors={[errors.address]} />
                </Field>

                <FieldError errors={[errors.timezone]} />
              </FieldGroup>

              <FieldError errors={[errors.root]} />
            </FieldSet>
          </form>
        </div>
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
              {isPending ? "Membuat Outlet..." : "Buat Outlet"}
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default SheetCreateOutlet;
