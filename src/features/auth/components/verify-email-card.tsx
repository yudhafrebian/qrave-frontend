"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, CheckCircle } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { ApiError } from "@/lib/api";
import { useVerifyEmailMutation } from "../api/auth.query";
import { useUrlToken } from "../hooks/use-url-token";

const VERIFY_TOKEN_KEY = "verify_token";

const VerifyEmailCard = () => {
  const { token, clearToken } = useUrlToken(VERIFY_TOKEN_KEY);
  const requestStarted = useRef(false);

  const { mutate, isPending, isSuccess, error } = useVerifyEmailMutation();

  useEffect(() => {
    if (requestStarted.current || !token) return;

    requestStarted.current = true;

    mutate(token, {
      onSuccess: () => {
        clearToken();
      },
      onError: (err) => {
        if (
          err instanceof ApiError &&
          err.code === "invalid_verification_token"
        ) {
          clearToken();
        }
      },
    });
  }, [clearToken, mutate, token]);

  if (token === undefined) return null;

  if (isSuccess) {
    return (
      <Card className="w-full max-w-sm">
        <CardContent className="space-y-4">
          <Alert className="border-green-800 bg-green-100 text-green-800">
            <CheckCircle />
            <AlertTitle>Email terverifikasi</AlertTitle>
            <AlertDescription>
              Alamat email Anda telah dikonfirmasi dan akun Qrave Anda siap
              digunakan.
            </AlertDescription>
          </Alert>

          <Button asChild className="w-full">
            <Link href="/login">Kembali ke halaman masuk</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!token) {
    return (
      <Card className="w-full max-w-sm">
        <CardContent className="space-y-4">
          <Alert className="border-destructive bg-destructive/10 text-destructive">
            <AlertTriangle />
            <AlertTitle>Token verifikasi tidak ditemukan</AlertTitle>
            <AlertDescription>
              Silakan periksa kembali link verifikasi dari email Anda.
            </AlertDescription>
          </Alert>

          <Button asChild className="w-full">
            <Link href="/login">Kembali ke halaman masuk</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (isPending) {
    return (
      <Card className="w-full max-w-sm">
        <CardContent className="flex items-center justify-center gap-2 py-6">
          <Spinner />
          <p>Memverifikasi email...</p>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    const isInvalidToken =
      error instanceof ApiError && error.code === "invalid_verification_token";

    return (
      <Card className="w-full max-w-sm">
        <CardContent className="space-y-4">
          <Alert className="border-destructive bg-destructive/10 text-destructive">
            <AlertTriangle />
            <AlertTitle>
              {isInvalidToken
                ? "Link verifikasi tidak valid atau kedaluwarsa."
                : "Verifikasi email gagal."}
            </AlertTitle>
            <AlertDescription>
              {isInvalidToken
                ? "Silakan minta link verifikasi baru."
                : "Terjadi masalah saat menghubungi server. Silakan coba lagi."}
            </AlertDescription>
          </Alert>

          <Button asChild className="w-full">
            <Link href="/login">Kembali ke halaman masuk</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return null;
};

export default VerifyEmailCard;
