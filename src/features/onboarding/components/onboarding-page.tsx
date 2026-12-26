"use client";
import { useState } from "react";
import WelcomeCard from "./welcome-card";
import Onboardinglayout from "./layout";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import BusinessInformationCard from "./business-information-card";
import { BusinessValues, OutletValues } from "../schema";
import OutletInformationCard from "./outlet-information-card";
import {
  useCreateBusinessMutation,
  useCreateOutletMutation,
} from "../api/onboarding.query";
import OnboardingReviewCard from "./onboarding-review-card";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/server-error";

const OnboardingPage = () => {
  const [businessData, setBusinessData] = useState<BusinessValues>();
  const [outletData, setOutletData] = useState<OutletValues>();
  const [businessId, setBusinessId] = useState<string>("");

  const params = useSearchParams();
  const router = useRouter();
  const step = params.get("step");
  const queryClient = useQueryClient();

  const createBusinessMutation = useCreateBusinessMutation();
  const createOutletMutation = useCreateOutletMutation();

  const handleBusinessNext = (data: BusinessValues) => {
    setBusinessData(data);
    router.push("/onboarding?step=outlet");
  };

  const handleOutletNext = (data: OutletValues) => {
    setOutletData(data);
    router.push("/onboarding?step=review");
  };

  const goToDashboard = (createdBusinessId: string) => {
    queryClient.invalidateQueries({ queryKey: ["businesses"] });
    queryClient.removeQueries({ queryKey: ["business", createdBusinessId] });
    toast.success("Berhasil membuat Bisnis dan Outlet");
    router.replace(`/dashboard/b/${createdBusinessId}`);
  };

  const handleSubmitOnBoarding = async () => {
    if (!businessData || !outletData) return;

    try {
      const business = await createBusinessMutation.mutateAsync(businessData);

      const createdBusinessId = business.id;
      setBusinessId(createdBusinessId);

      await createOutletMutation.mutateAsync({
        payload: outletData,
        businessId: createdBusinessId,
      });

      goToDashboard(createdBusinessId);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleCreateOutlet = () => {
    if (!outletData || !businessId) return;

    createOutletMutation.mutate(
      {
        payload: outletData,
        businessId: businessId,
      },
      {
        onSuccess: () => {
          goToDashboard(businessId);
        },
        onError: (error) => {
          toast.error(getErrorMessage(error));
        },
      },
    );
  };

  if (step === "welcome" || !step) {
    return (
      <Onboardinglayout
        title="Mulai kelola bisnis Anda"
        subtitle="Lengkapi informasi bisnis dan outlet pertama Anda untuk mulai menggunakan Qrave."
      >
        <WelcomeCard onNext={() => router.push("/onboarding?step=business")} />
      </Onboardinglayout>
    );
  }

  if (step === "business") {
    return (
      <Onboardinglayout
        title="Informasi bisnis"
        subtitle="Masukkan informasi dasar bisnis yang akan Anda kelola di Qrave."
      >
        <BusinessInformationCard
          onNext={handleBusinessNext}
          onBack={() => router.push("/onboarding?step=welcome")}
          defaultValues={businessData}
        />
      </Onboardinglayout>
    );
  }

  if (step === "outlet") {
    return (
      <Onboardinglayout
        title="Buat Outlet Pertama"
        subtitle={`Tambahkan lokasi operasional pertama bisnis Anda. Anda dapat \nmenambahkan outlet lain setelah onboarding selesai.`}
      >
        <OutletInformationCard
          onNext={handleOutletNext}
          onBack={() => router.push("/onboarding?step=business")}
          defaultValues={outletData}
        />
      </Onboardinglayout>
    );
  }

  if (step === "review") {
    return (
      <Onboardinglayout
        title="Tinjau data Anda"
        subtitle="Periksa kembali informasi bisnis dan outlet sebelum membuatnya."
      >
        <OnboardingReviewCard
          business={businessData}
          outlet={outletData}
          isPendingBusiness={createBusinessMutation.isPending}
          isPendingOutlet={createOutletMutation.isPending}
          businessError={createBusinessMutation.error}
          outletError={createOutletMutation.error}
          onBack={() => router.push("/onboarding?step=outlet")}
          onSubmit={handleSubmitOnBoarding}
          onRetryOutlet={handleCreateOutlet}
        />
      </Onboardinglayout>
    );
  }

  return null;
};

export default OnboardingPage;
