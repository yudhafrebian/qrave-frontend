"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, CheckCircle, Eye, EyeClosed, Lock } from "lucide-react";

import { Alert, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

import { ApiError } from "@/lib/api";
import { setServerError } from "@/lib/server-error";
import { useResetPasswordMutation } from "../api/auth.query";
import { useUrlToken } from "../hooks/use-url-token";
import { resetPasswordSchema, type ResetPasswordValues } from "../schemas";
import { useState } from "react";

const RESET_ERRORS = {
  invalid_reset_token: "Link tidak valid atau sudah kedaluwarsa.",
};

const RESET_TOKEN_KEY = "reset_token";

const ResetPasswordCard = () => {
  const { token, clearToken } = useUrlToken(RESET_TOKEN_KEY);
  const [show, setShow] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const { mutate, isPending, isSuccess, error } = useResetPasswordMutation();

  const onSubmit = ({ newPassword }: ResetPasswordValues) => {
    if (!token || isPending) return;

    mutate(
      { token, newPassword },
      {
        onSuccess: () => {
          clearToken();
        },
        onError: (err) => {
          if (err instanceof ApiError && err.code === "invalid_reset_token") {
            clearToken();
          }

          setServerError(err, setError, {
            fields: ["newPassword"],
            messages: RESET_ERRORS,
          });
        },
      },
    );
  };

  if (token === undefined) return null;

  const tokenInvalid =
    token === null ||
    (error instanceof ApiError && error.code === "invalid_reset_token");

  if (isSuccess) {
    return (
      <Card className="w-full max-w-sm">
        <CardContent className="space-y-4">
          <Alert className="border-green-800 bg-green-100 text-green-800">
            <CheckCircle />
            <AlertTitle>Password berhasil diganti. Silakan login.</AlertTitle>
          </Alert>

          <Button asChild className="w-full">
            <Link href="/login">Ke halaman login</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (tokenInvalid) {
    return (
      <Card className="w-full max-w-sm">
        <CardContent className="space-y-4">
          <Alert className="border-destructive bg-destructive/10 text-destructive">
            <AlertTriangle />
            <AlertTitle>Link tidak valid atau sudah kedaluwarsa.</AlertTitle>
          </Alert>

          <Button asChild className="w-full">
            <Link href="/forgot-password">Minta link baru</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-sm">
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FieldSet>
            <FieldGroup>
              {errors.root && (
                <Alert className="border-destructive bg-destructive/10 text-destructive">
                  <AlertTriangle />
                  <AlertTitle>{errors.root.message}</AlertTitle>
                </Alert>
              )}

              <Field data-invalid={!!errors.newPassword}>
                <FieldLabel htmlFor="newPassword">Password baru</FieldLabel>

                <InputGroup>
                  <InputGroupInput
                    id="newPassword"
                    type={show ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Minimal 12 karakter"
                    aria-invalid={!!errors.newPassword}
                    {...register("newPassword")}
                  />

                  <InputGroupAddon>
                    <Lock />
                  </InputGroupAddon>

                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      type="button"
                      onClick={() => setShow((s) => !s)}
                      aria-label={
                        show ? "Sembunyikan password" : "Tampilkan password"
                      }
                    >
                      {show ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeClosed className="h-4 w-4" />
                      )}
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>

                <FieldError errors={[errors.newPassword]} />
              </Field>

              <Field data-invalid={!!errors.confirmPassword}>
                <FieldLabel htmlFor="confirmPassword">
                  Konfirmasi password
                </FieldLabel>

                <InputGroup>
                  <InputGroupInput
                    id="confirmPassword"
                    type={show ? "text" : "password"}
                    autoComplete="new-password"
                    aria-invalid={!!errors.confirmPassword}
                    {...register("confirmPassword")}
                  />

                  <InputGroupAddon>
                    <Lock />
                  </InputGroupAddon>
                </InputGroup>

                <FieldError errors={[errors.confirmPassword]} />
              </Field>

              <Field>
                <Button type="submit" className="w-full" disabled={isPending}>
                  {isPending ? "Menyimpan..." : "Simpan password baru"}
                </Button>
              </Field>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
};

export default ResetPasswordCard;
