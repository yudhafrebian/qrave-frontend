"use client";

import { useEffect, useState } from "react";

const COOLDOWN_SECONDS = 60;

export function useResendCountdown() {
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = window.setTimeout(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [countdown]);

  const startCountdown = () => {
    setCountdown(COOLDOWN_SECONDS);
  };

  return {
    countdown,
    canResend: countdown === 0,
    startCountdown,
  };
}