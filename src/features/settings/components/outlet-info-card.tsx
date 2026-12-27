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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BusinessDetail } from "@/features/business/api/business.api";
import { Outlet, useGetOutletsQuery } from "@/features/outlets";
import { Edit } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

interface OutletInfoCardProps {
  business: BusinessDetail | undefined;
}

const OutletInfoCard: React.FC<OutletInfoCardProps> = (props) => {
  const [selectedOutletId, setSelectedOutletId] = useState("");
  const [isEditable, setIsEditable] = useState<boolean>(false);

  if (!props.business) {
    return null;
  }

  const { data, isPending } = useGetOutletsQuery(props.business?.id);

  const { register, reset } = useForm<Outlet>({
    defaultValues: {
      id: "",
      businessId: "",
      name: "",
      code: "",
      phone: "",
      address: "",
      timezone: "Asia/Jakarta",
      active: true,
      createdAt: "",
      updatedAt: "",
    },
  });

  useEffect(() => {
    if (!data?.length) {
      setSelectedOutletId("");
      return;
    }

    const selectedOutletExist = data.some(
      (outlet) => outlet.id === selectedOutletId,
    );

    if (!selectedOutletExist) {
      setSelectedOutletId(data[0].id);
    }
  }, [data, selectedOutletId]);

  const selectedOutlet = data?.find((outlet) => outlet.id === selectedOutletId);

  useEffect(() => {
    if (!selectedOutlet) return;

    reset({
      ...selectedOutlet,
      phone: selectedOutlet.phone ?? "",
      address: selectedOutlet.address ?? "",
    });

    setIsEditable(false);
  }, [selectedOutlet, reset]);

  if (!props.business) return null;

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Informasi Per Outlet</CardTitle>
        <CardDescription className="flex items-center gap-4">
          Pilih Outlet:
          <Select value={selectedOutletId} onValueChange={setSelectedOutletId}>
            <SelectTrigger>
              <SelectValue placeholder="Pilih Outlet" />
            </SelectTrigger>
            <SelectContent>
              {data?.map((outlet) => (
                <SelectItem key={outlet.id} value={outlet.id}>
                  {outlet.name} ({outlet.code})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!isPending && !data?.length && (
          <p className="text-sm text-muted-foreground">
            Belum ada outlet yang terdaftar.
          </p>
        )}

        {selectedOutlet && (
          <form>
            <FieldSet className="w-3/4" disabled={!isEditable}>
              <FieldGroup className="grid grid-cols-2">
                <Field>
                  <FieldLabel>Nama Outlet</FieldLabel>
                  <Input {...register("name")} />
                </Field>

                <Field>
                  <FieldLabel>Kode Outlet</FieldLabel>
                  <Input {...register("code")} />
                </Field>

                <Field>
                  <FieldLabel>Nomor Telepon</FieldLabel>
                  <Input {...register("phone")} />
                </Field>

                <Field>
                  <FieldLabel>Zona Waktu</FieldLabel>
                  <Input {...register("timezone")} />
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>Alamat Outlet</FieldLabel>
                  <Textarea {...register("address")} />
                </Field>
              </FieldGroup>
            </FieldSet>

            <div className="mt-4">
              {!isEditable ? (
                <Button type="button" onClick={() => setIsEditable(true)}>
                  <Edit /> Ubah data
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => {
                    reset({
                      ...selectedOutlet,
                      phone: selectedOutlet.phone ?? "",
                      address: selectedOutlet.address ?? "",
                    });
                    setIsEditable(false);
                  }}
                >
                  Batal
                </Button>
              )}
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
};

export default OutletInfoCard;
