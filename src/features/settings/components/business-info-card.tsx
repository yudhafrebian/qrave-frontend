import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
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
import { Textarea } from "@/components/ui/textarea";
import { BusinessDetail } from "@/features/business/api/business.api";
import { Edit } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

interface BusinessInfoCardProps {
  business: BusinessDetail | undefined;
}

const BusinessInfoCard: React.FC<BusinessInfoCardProps> = (props) => {
  const [isEditable, setIsEditable] = useState<boolean>(false);

  const {
    register,
    reset,
    formState: { errors },
  } = useForm<BusinessDetail>({
    defaultValues: props.business,
  });

useEffect(() => {
  if (props.business) {
    reset({
      ...props.business,
      name: props.business.name ?? "",
      legalName: props.business.legalName ?? "",
      phone: props.business.phone ?? "",
      email: props.business.email ?? "",
      address: props.business.address ?? "",
    });
  }
}, [props.business, reset]);

const handleCancel = () => {
  if (!props.business) return;

  reset({
    ...props.business,
    name: props.business.name ?? "",
    legalName: props.business.legalName ?? "",
    phone: props.business.phone ?? "",
    email: props.business.email ?? "",
    address: props.business.address ?? "",
  });

  setIsEditable(false);
};

  if (!props.business) return null;
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Informasi Bisnis</CardTitle>
        <CardDescription>
          Perubahan di sini berlaku untuk seluruh bisnis {props.business?.name}.
        </CardDescription>
        <CardAction>
          <Badge className="bg-green-50 text-green-700" variant={"outline"}>
            {props.business?.entitlement.status}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <FieldSet className="w-3/4">
            <FieldGroup className="grid grid-cols-2">
              <Field data-invalid={!!errors.name}>
                <FieldLabel>Nama Bisnis</FieldLabel>
                <Input {...register("name")} disabled={!isEditable} />
                {/* <FieldError errors={errors.name} /> */}
              </Field>

              <Field data-invalid={!!errors.legalName}>
                <FieldLabel>Nama Legal Bisnis</FieldLabel>
                <Input {...register("legalName")} disabled={!isEditable} />
                {/* <FieldError errors={errors.name} /> */}
              </Field>

              <Field data-invalid={!!errors.phone}>
                <FieldLabel>Nomor Telepon</FieldLabel>
                <Input {...register("phone")} disabled={!isEditable} />
                {/* <FieldError errors={errors.name} /> */}
              </Field>

              <Field data-invalid={!!errors.email}>
                <FieldLabel>Email Bisnis</FieldLabel>
                <Input {...register("email")} disabled={!isEditable} />
                {/* <FieldError errors={errors.name} /> */}
              </Field>
            </FieldGroup>
            <FieldGroup>
              <Field data-invalid={!!errors.address}>
                <FieldLabel>Alamat</FieldLabel>
                <Textarea {...register("address")} disabled={!isEditable} />
              </Field>
            </FieldGroup>

            {!isEditable ? (
              <div>
                <Button type="button" onClick={() => setIsEditable(true)}>
                  <Edit /> Ubah data
                </Button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant={"destructive"}
                  type="button"
                  onClick={handleCancel}
                >
                  Batal
                </Button>
                <Button type="submit">Ubah</Button>
              </div>
            )}
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
};

export default BusinessInfoCard;
