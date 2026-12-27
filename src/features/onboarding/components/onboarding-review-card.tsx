"use client";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BusinessValues, OutletValues } from "../schema";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { AlertCircle, Building, ChevronLeft, Edit, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/lib/server-error";

interface OnboardingReviewCardProps {
  business: BusinessValues | undefined;
  outlet: OutletValues | undefined;
  isPendingBusiness: boolean;
  isPendingOutlet: boolean;
  businessError: Error | null;
  outletError: Error | null;
  onBack: () => void;
  onSubmit: () => void;
  onRetryOutlet: () => void;
}

const AlertBusinessLoading = () => {
  return (
    <Alert>
      <Spinner />
      <AlertTitle>Membuat bisnis Anda...</AlertTitle>
      <AlertDescription>
        Mohon tunggu sebentar dan jangan menutup halaman ini.
      </AlertDescription>
    </Alert>
  );
};

const AlertOutletLoading = () => {
  return (
    <Alert>
      <Spinner />
      <AlertTitle>Menyiapkan outlet pertama...</AlertTitle>
      <AlertDescription>
        Menghubungkan outlet pertama ke bisnis Anda.
      </AlertDescription>
    </Alert>
  );
};

const OnboardingReviewCard: React.FC<OnboardingReviewCardProps> = (props) => {
  const router = useRouter();
  return (
    <Card className="w-full max-w-md">
      <CardContent>
        <div className="flex flex-col gap-4">
          {props.isPendingBusiness && <AlertBusinessLoading />}
          {props.isPendingOutlet && <AlertOutletLoading />}
          {props.businessError && (
            <Alert variant="destructive">
              <AlertCircle />
              <AlertTitle>Bisnis gagal dibuat</AlertTitle>
              <AlertDescription className="flex flex-col gap-3">
                {getErrorMessage(props.businessError)}

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={props.onSubmit}
                  disabled={props.isPendingBusiness}
                >
                  Coba Lagi
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {props.outletError && (
            <Alert variant="destructive">
              <AlertCircle />
              <AlertTitle>Outlet gagal dibuat</AlertTitle>
              <AlertDescription className="flex flex-col gap-3">
                {getErrorMessage(props.outletError)}

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={props.onRetryOutlet}
                  disabled={props.isPendingOutlet}
                >
                  Coba Lagi
                </Button>
              </AlertDescription>
            </Alert>
          )}

          <Card className="w-full bg-secondary/50">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <Building className="text-primary" /> Informasi Bisnis
              </CardTitle>
              <CardAction>
                <Button
                  size={"sm"}
                  onClick={() => router.push("/onboarding?step=business")}
                  disabled={
                    props.isPendingBusiness ||
                    props.isPendingOutlet ||
                    !!props.outletError
                  }
                >
                  <Edit /> Ubah
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-muted-foreground text-sm">Nama bisnis</p>
                  <p className="text-sm font-semibold ">
                    {props.business?.name}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">
                    Nama legal bisnis
                  </p>
                  <p className="text-sm font-semibold ">
                    {props.business?.legalName || "-"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Nomor telepon</p>
                  <p className="text-sm font-semibold ">
                    {props.business?.phone || "-"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Email</p>
                  <p className="text-sm font-semibold ">
                    {props.business?.email || "-"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Alamat</p>
                  <p className="text-sm font-semibold">
                    {props.business?.address || "-"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="w-full bg-secondary/50">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <Store className="text-gray-500" /> Informasi Outlet Pertama
              </CardTitle>
              <CardAction>
                <Button
                  size={"sm"}
                  onClick={() => router.push("/onboarding?step=outlet")}
                  disabled={props.isPendingBusiness || props.isPendingOutlet}
                >
                  <Edit /> Ubah
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-muted-foreground text-sm">Nama outlet</p>
                  <p className="text-sm font-semibold">{props.outlet?.name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Kode outlet</p>
                  <p className="text-sm font-semibold ">
                    {props.outlet?.code || "-"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Zona waktu</p>
                  <p className="text-sm font-semibold ">
                    {props.outlet?.timezone}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button
              type="button"
              variant={"outline"}
              onClick={() => props.onBack()}
              disabled={props.isPendingBusiness || props.isPendingOutlet}
            >
              <ChevronLeft /> Kembali
            </Button>
            <Button
              disabled={props.isPendingBusiness || props.isPendingOutlet}
              onClick={props.outletError ? props.onRetryOutlet : props.onSubmit}
            >
              {props.outletError
                ? "Buat Outlet lagi"
                : "Buat Bisnis dan Outlet"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OnboardingReviewCard;
