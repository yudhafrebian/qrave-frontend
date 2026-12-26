"use client";

import { useEffect } from "react";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { ErrorState } from "@/components/error-state";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const { reset } = useQueryErrorResetBoundary();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      className="min-h-screen"
      error={error}
      onRetry={() => {
        // Tanpa reset, query yang gagal langsung melempar error lamanya lagi.
        reset();
        retry();
      }}
    />
  );
}
