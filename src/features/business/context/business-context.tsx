"use client";

import { createContext, useContext, type ReactNode } from "react";

import { useGetBusinessByIdQuery } from "../api/business.query";

type BusinessContextValue = {
  businessId: string;
  business: ReturnType<typeof useGetBusinessByIdQuery>["data"];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  refetch: () => void;
};

const BusinessContext = createContext<BusinessContextValue | null>(null);

export function BusinessProvider({
  businessId,
  children,
}: {
  businessId: string;
  children: ReactNode;
}) {
  const {
    data: business,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetBusinessByIdQuery(businessId);

  return (
    <BusinessContext.Provider
      value={{
        businessId,
        business,
        isLoading,
        isError,
        error,
        refetch: () => {
          void refetch();
        },
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  const context = useContext(BusinessContext);

  if (!context) {
    throw new Error("useBusiness must be used within BusinessProvider");
  }

  return context;
}
