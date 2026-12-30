import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BusinessDetail } from "@/features/business";
import { Store } from "lucide-react";
import { Outlet } from "../types";
import { Progress } from "@/components/ui/progress";
import { cn } from "cn";

interface OutletCountProps {
  activeCount: number;
  maxOutlets: number | null;
  isQuotaFull: boolean;
}

const OutletCount: React.FC<OutletCountProps> = (props) => {
  const percent = props.maxOutlets
    ? Math.min(100, (props.activeCount / props.maxOutlets) * 100)
    : 100;

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <div className="flex gap-2 items-center">
              <Store className="text-primary" />
              <p className="font-bold">
                {props.maxOutlets === null
                  ? `${props.activeCount} outlet aktif`
                  : `${props.activeCount} dari ${props.maxOutlets} outlet aktif`}
              </p>
            </div>
            <p className="text-muted-foreground">
              {props.maxOutlets === null
                ? "Paketmu tidak membatasi jumlah outlet"
                : "Hanya outlet aktif yang dihitung ke kuota paket"}
            </p>
          </div>

          {props.maxOutlets !== null && (
            <Progress
              value={percent}
              aria-label="Pemakaian kuota outlet"
              className={cn(
                props.isQuotaFull &&
                  "*:data-[slot=progress-indicator]:bg-destructive",
              )}
            />
          )}

          {props.isQuotaFull && (
            <p className="text-destructive">
              Kuota outlet aktif sudah penuh. Nonaktifkan salah satu outlet
              untuk menambah atau mengaktifkan outlet lain.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default OutletCount;
