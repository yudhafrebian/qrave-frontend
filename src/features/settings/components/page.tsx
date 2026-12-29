"use client";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useBusiness } from "@/features/business";
import BusinessInfoCard from "./business-info-card";
import OutletInfoCard from "./outlet-info-card";
import TaxCard from "./tax-card";
import ReceiptCard from "./receipt-card";

const SettingsPage = () => {
  const { business, isLoading, isError, error, refetch } = useBusiness();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Spinner />
      </div>
    );
  }

  if (isError && !business) {
    return (
      <div>
        <p>{error?.message ?? "Gagal memuat informasi bisnis."}</p>
        <Button onClick={refetch}>Coba lagi</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Pengaturan Bisnis & Outlet</h1>
        <p className="text-muted-foreground text-sm">
          Kelola identitas bisnis secara menyeluruh serta konfigurasi
          operasional masing-masing outlet.
        </p>
      </div>
      <Tabs defaultValue="business">
        <TabsList variant={"line"}>
          <TabsTrigger value="business">Profil Bisnis</TabsTrigger>
          <TabsTrigger value="outlets">Outlet</TabsTrigger>
          <TabsTrigger value="tax">Pajak & Service Charge</TabsTrigger>
          <TabsTrigger value="receipt">Struk</TabsTrigger>
        </TabsList>
        <TabsContent value="business">
          <BusinessInfoCard business={business} />
        </TabsContent>
        <TabsContent value="outlets">
          <OutletInfoCard business={business} />
        </TabsContent>
        <TabsContent value="tax">
          <TaxCard business={business} />
        </TabsContent>
        <TabsContent value="receipt">
          <ReceiptCard business={business} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsPage;
