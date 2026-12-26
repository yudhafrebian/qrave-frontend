import { OnboardingPage } from "@/features/onboarding";
import { Suspense } from "react";

const Page = () => {
  return (
    <Suspense fallback={<div>Memuat onboarding...</div>}>
      <OnboardingPage />
    </Suspense>
  );
};

export default Page;
