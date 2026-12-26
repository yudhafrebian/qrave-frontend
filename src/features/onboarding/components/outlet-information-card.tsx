import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { OutletFormValues, outletSchema, OutletValues } from "../schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface OutletInformationCardProps {
  onNext: (data: OutletValues) => void;
  onBack: () => void;
  defaultValues?: OutletValues;
}

const OutletInformationCard: React.FC<OutletInformationCardProps> = (props) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<OutletFormValues, unknown, OutletValues>({
    resolver: zodResolver(outletSchema),
    defaultValues: props.defaultValues ?? {
      name: "",
      code: "",
      timezone: "Asia/Jakarta",
    },
  });

  const onSubmit = (data: OutletValues) => {
    props.onNext(data);
  };

  return (
    <Card className="w-full max-w-md">
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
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
                <FieldDescription>
                  Nama lokasi atau cabang bisnis yang akan digunakan dalam
                  operasional.
                </FieldDescription>
                <FieldError errors={[errors.name]} />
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
                <FieldLabel>
                  Zona Waktu
                  <span className="text-muted-foreground">(Opsional)</span>
                </FieldLabel>
                <Controller
                  name="timezone"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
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
                <FieldDescription>Zona waktu outlet.</FieldDescription>
                <FieldError errors={[errors.timezone]} />
              </Field>

              <Field>
                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant={"outline"}
                    onClick={() => props.onBack()}
                  >
                    <ChevronLeft /> Kembali
                  </Button>
                  <Button type="submit">
                    Lanjutkan <ChevronRight />
                  </Button>
                </div>
              </Field>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
};

export default OutletInformationCard;
