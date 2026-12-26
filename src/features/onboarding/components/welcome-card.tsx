import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, Building, Store } from "lucide-react";

interface WelcomeCardProps {
  onNext: () => void;
}

const WelcomeCard: React.FC<WelcomeCardProps> = (props) => {
  return (
    <Card className="w-full max-w-md">
      <CardContent>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex gap-4">
              <div>
                <Building className="text-primary" width={32} height={32} />
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">
                  Satu bisnis untuk akun Anda
                </p>
                <p className="text-muted-foreground">
                  Setiap akun memiliki satu bisnis utama sebagai pusat
                  pengelolaan operasional Qrave.
                </p>
              </div>
            </div>
            <Separator />
            <div className="flex gap-4">
              <div>
                <Store className="text-gray-500" width={32} height={32} />
              </div>
              <div>
                <p className="text-sm font-semibold mb-1">
                  Outlet pertama dan cabang lainnya
                </p>
                <p className="text-muted-foreground">
                  Anda akan membuat satu outlet pertama saat onboarding. Outlet
                  tambahan dapat dikelola nanti melalui dashboard.
                </p>
              </div>
            </div>
          </div>
          <Alert>
            <AlertCircle />
            <AlertDescription>
              Proses ini hanya membutuhkan beberapa langkah singkat sebelum Anda
              masuk ke dashboard.
            </AlertDescription>
          </Alert>
          <Button onClick={props.onNext} size={"lg"}>
            Mulai Sekarang
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default WelcomeCard;
