import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { Outlet } from "../types";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useGetOutletChargeSetting } from "../api/outlets.query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SheetDetailOutletProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  outlet: Outlet;
}

const SheetDetailOutlet: React.FC<SheetDetailOutletProps> = (props) => {
  const { data } = useGetOutletChargeSetting(props.open ? props.outlet.id : "");

  const timezoneFormatter = () => {
    switch (props.outlet.timezone) {
      case "Asia/Jakarta":
        return "WIB - Jakarta";
      case "Asia/Makassar":
        return "WITA - Makassar";
      case "Asia/Jayapura":
        return "WIT - Jayapura";
    }
  };

  const taxModeFormatter = () => {
    switch (data?.taxMode) {
      case "ADDED":
        return "Ditambahkan ke harga";
      case "INCLUDED":
        return "Termasuk harga";
      case "NONE":
        return "Tidak ada";
    }
  };

  const serviceModeFormatter = () => {
    switch (data?.serviceChargeMode) {
      case "ADDED":
        return "Ditambahkan ke harga";
      case "INCLUDED":
        return "Termasuk harga";
      case "NONE":
        return "Tidak ada";
    }
  };

  return (
    <Sheet open={props.open} onOpenChange={props.onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Detail Outlet</SheetTitle>
        </SheetHeader>
        <Separator />
        <div className="flex flex-col gap-2 px-6 py-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-xl font-bold">{props.outlet.name}</h1>
            <div className="flex gap-2">
              <Badge variant={"secondary"}>{props.outlet.code}</Badge>
              <Badge>{props.outlet.active ? "AKTIF" : "NONAKTIF"}</Badge>
            </div>
          </div>
        </div>
        <Separator />
        <div className="flex flex-col gap-6 px-6 py-4">
          <div className="grid grid-cols-2  gap-6">
            <div className="flex flex-col ">
              <p className="text-muted-foreground font-semibold">
                Nomor Telepon
              </p>
              <p className="text-sm">{props.outlet.phone}</p>
            </div>
            <div className="flex flex-col ">
              <p className="text-muted-foreground font-semibold">Zona Waktu</p>
              <p className="text-sm">{timezoneFormatter()}</p>
            </div>
            <div className="flex flex-col ">
              <p className="text-muted-foreground font-semibold">
                Tanggal Dibuat
              </p>
              <p className="text-sm">
                {format(new Date(props.outlet.createdAt), "dd MMMM y", {
                  locale: id,
                })}
              </p>
            </div>
            <div className="flex flex-col ">
              <p className="text-muted-foreground font-semibold">
                Terakhir Diubah
              </p>
              <p className="text-sm">
                {format(new Date(props.outlet.updatedAt), "dd MMMM y", {
                  locale: id,
                })}
              </p>
            </div>
          </div>

          <div className="flex flex-col ">
            <p className="text-muted-foreground font-semibold">Alamat</p>
            <p className="text-sm">{props.outlet.address}</p>
          </div>
                
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Ringkasan Pajak & Layanan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <div>
                  <p>
                    Pajak <span className="font-semibold">{data?.taxName}</span>{" "}
                    Sebesar{" "}
                    <span className="font-semibold">{data?.taxRate}%</span>
                  </p>
                  <p>
                    Mode Pajak:{" "}
                    <span className="font-semibold">
                      {taxModeFormatter()}
                    </span>
                  </p>
                </div>
                <div>
                  <p>
                    Layanan{" "}
                    <span className="font-semibold">
                      {data?.serviceChargeName}
                    </span>{" "}
                    Sebesar{" "}
                    <span className="font-semibold">
                      {" "}
                      {data?.serviceChargeRate}%
                    </span>
                  </p>
                  <p>
                    Mode Layanan:{" "}
                    <span className="font-semibold">
                      {serviceModeFormatter()}
                    </span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default SheetDetailOutlet;
