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
import { BusinessDetail, useUpdateBusiness } from "@/features/business";
import {
  UpdateBusinessFormValues,
  UpdateBusinessPayload,
  updateBusinessSchema,
} from "@/features/business/schema";
import { setServerError } from "@/lib/server-error";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit } from "lucide-react";
import {  useState } from "react";
import { useForm } from "react-hook-form";

interface BusinessInfoCardProps {
  business: BusinessDetail | undefined;
}

const toFormValues = (b?: BusinessDetail): UpdateBusinessFormValues => ({
  name: b?.name ?? "",
  legalName: b?.legalName ?? "",
  phone: b?.phone ?? "",
  email: b?.email ?? "",
  address: b?.address ?? "",
});

const BusinessInfoCard: React.FC<BusinessInfoCardProps> = (props) => {
  const [isEditable, setIsEditable] = useState<boolean>(false);

  const { handleUpdate, isPending } = useUpdateBusiness();

  const {
    register,
    reset,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateBusinessFormValues, unknown, UpdateBusinessPayload>({
    resolver: zodResolver(updateBusinessSchema),
    values: toFormValues(props.business),
  });

  const onSubmit = (payload: UpdateBusinessPayload) => {
    if (!props.business) return;

    handleUpdate(
      { businessId: props.business.id, payload },
      {
        onSuccess: () => setIsEditable(false),
        onError: (error) =>
          setServerError(error, setError, {
            fields: ["name", "legalName", "phone", "email", "address"],
          }),
      },
    );
  };

  const handleCancel = () => {
    reset(toFormValues(props.business));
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
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FieldSet className="w-3/4" disabled={!isEditable || isPending}>
            <FieldGroup className="grid grid-cols-2">
              <Field data-invalid={!!errors.name}>
                <FieldLabel>Nama Bisnis</FieldLabel>
                <Input {...register("name")} />
                <FieldError errors={[errors.name]} />
              </Field>

              <Field data-invalid={!!errors.legalName}>
                <FieldLabel>Nama Legal Bisnis</FieldLabel>
                <Input {...register("legalName")} />
                <FieldError errors={[errors.legalName]} />
              </Field>

              <Field data-invalid={!!errors.phone}>
                <FieldLabel>Nomor Telepon</FieldLabel>
                <Input {...register("phone")} />
                <FieldError errors={[errors.phone]} />
              </Field>

              <Field data-invalid={!!errors.email}>
                <FieldLabel>Email Bisnis</FieldLabel>
                <Input {...register("email")} />
                <FieldError errors={[errors.email]} />
              </Field>
            </FieldGroup>
            <FieldGroup>
              <Field data-invalid={!!errors.address}>
                <FieldLabel>Alamat</FieldLabel>
                <Textarea {...register("address")} />
                <FieldError errors={[errors.address]} />
              </Field>
            </FieldGroup>

            <FieldError errors={[errors.root]} />
          </FieldSet>
          <div className="mt-4 flex gap-2">
            {!isEditable ? (
              <Button type="button" onClick={() => setIsEditable(true)}>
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
                  {isPending ? "Menyimpan..." : "Simpan Perubahan"}
                </Button>
              </>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default BusinessInfoCard;
