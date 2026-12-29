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
import { useForm } from "react-hook-form";
import { BusinessFormValues, businessSchema, BusinessValues } from "../schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BusinessInformationCardProps {
  onNext: (data: BusinessValues) => void;
  onBack: () => void;
  defaultValues?: BusinessValues;
}

const BusinessInformationCard: React.FC<BusinessInformationCardProps> = (
  props,
) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BusinessFormValues, unknown, BusinessValues>({
    resolver: zodResolver(businessSchema),
    defaultValues: props.defaultValues ?? {
      name: "",
      legalName: "",
      phone: "",
      email: "",
      address: "",
    },
  });

  const onSubmit = (data: BusinessValues) => {
    props.onNext(data);
  };

  return (
    <Card className="w-full max-w-md">
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldSet>
            <FieldGroup>
              <Field data-invalid={!!errors.name}>
                <FieldLabel>Nama Bisnis</FieldLabel>
                <Input
                  id="name"
                  {...register("name")}
                  aria-invalid={!!errors.name}
                  placeholder="Kopi Senja"
                />
                <FieldDescription>
                  Nama bisnis yang akan ditampilkan di dashboard Qrave
                </FieldDescription>
                <FieldError errors={[errors.name]} />
              </Field>

              <Field data-invalid={!!errors.legalName}>
                <FieldLabel>
                  Nama Legal Bisnis
                  <span className="text-muted-foreground">(Opsional)</span>
                </FieldLabel>
                <Input
                  id="legalName"
                  {...register("legalName")}
                  aria-invalid={!!errors.legalName}
                  placeholder="PT Cafe Enak Nusantara"
                />
                <FieldDescription>
                  Nama resmi bisnis sesuai dokumen legal, jika tersedia.
                </FieldDescription>
                <FieldError errors={[errors.legalName]} />
              </Field>

              <Field data-invalid={!!errors.phone}>
                <FieldLabel>
                  Nomor Telepon Bisnis
                  <span className="text-muted-foreground">(Opsional)</span>
                </FieldLabel>
                <Input
                  id="phone"
                  {...register("phone")}
                  aria-invalid={!!errors.phone}
                  placeholder="081xxx"
                />
                <FieldDescription>
                  Nomor telepon yang dapat dihubungi pelanggan atau pihak
                  terkait.
                </FieldDescription>
                <FieldError errors={[errors.phone]} />
              </Field>

              <Field data-invalid={!!errors.email}>
                <FieldLabel>
                  Email Bisnis
                  <span className="text-muted-foreground">(Opsional)</span>
                </FieldLabel>
                <Input
                  id="email"
                  {...register("email")}
                  aria-invalid={!!errors.email}
                  placeholder="kopisenja@gmail.com"
                />
                <FieldDescription>
                  Alamat email resmi untuk komunikasi bisnis.
                </FieldDescription>
                <FieldError errors={[errors.email]} />
              </Field>

              <Field data-invalid={!!errors.address}>
                <FieldLabel>
                  Alamat Bisnis
                  <span className="text-muted-foreground">(Opsional)</span>
                </FieldLabel>
                <Textarea
                  id="address"
                  {...register("address")}
                  aria-invalid={!!errors.address}
                  placeholder="Jl. Apel no.1, Surabaya"
                />
                <FieldDescription>
                  Alamat utama atau alamat legal bisnis.
                </FieldDescription>
                <FieldError errors={[errors.address]} />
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

export default BusinessInformationCard;
