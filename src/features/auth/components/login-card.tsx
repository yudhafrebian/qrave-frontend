"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { useForm } from "react-hook-form";
import { loginSchema, LoginValues } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "../hooks/useAuth";
import { setServerError } from "@/lib/server-error";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { AlertTriangle, Eye, EyeClosed, Lock, Mail } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { GoogleButton } from "./google-button";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { useResendCountdown } from "../hooks/use-resend-countdown";
import { useResendVerificationMutation } from "../api/auth.query";
import { Spinner } from "@/components/ui/spinner";

const LOGIN_ERRORS = {
  invalid_credentials: "Email atau password salah",
  email_not_verified: "Email belum diverifikasi. Cek inbox kamu.",
  too_many_attempts: "Terlalu banyak percobaan, coba lagi nanti",
};

const LoginCard = () => {
  const [type, setType] = useState<"password" | "text">("password");
  const [emailBody, setEmailBody] = useState<string>("");
  const { countdown, canResend, startCountdown } = useResendCountdown();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const { handleLogin, isPending } = useLogin();
  const { mutate: mutateResend, isPending: isPendingResend } =
    useResendVerificationMutation();

  const onSubmit = (values: LoginValues) => {
    setEmailBody(values.email);
    handleLogin(values, (error) =>
      setServerError(error, setError, {
        fields: ["email", "password"],
        messages: LOGIN_ERRORS,
      }),
    );
  };
  const resendVerification = () => {
    if (!canResend) return;
    mutateResend(emailBody, {
      onSuccess: () => startCountdown(),
    });
  };

  return (
    <Card className="w-full max-w-sm">
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FieldSet>
            <FieldGroup>
              {errors.root && (
                <Field data-invalid={!!errors.root}>
                  <Alert className="border-destructive bg-destructive/10 text-destructive">
                    <AlertTriangle />
                    <AlertTitle>{errors.root.message}</AlertTitle>
                    {errors.root.message ===
                      "Email belum diverifikasi. Cek inbox kamu." && (
                      <>
                        <AlertDescription>
                          Tekan tombol kirim ulang verifikasi email.
                        </AlertDescription>
                        <AlertAction>
                          <Button
                            onClick={resendVerification}
                            type="button"
                            size={"sm"}
                            disabled={!canResend}
                          >
                            {isPendingResend ? (
                              <Spinner />
                            ) : !canResend ? (
                              `(${countdown})`
                            ) : (
                              "Kirim ulang"
                            )}
                          </Button>
                        </AlertAction>
                      </>
                    )}
                  </Alert>
                </Field>
              )}
              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    type="email"
                    placeholder="Email"
                    {...register("email")}
                  />
                  <InputGroupAddon>
                    <Mail />
                  </InputGroupAddon>
                </InputGroup>
                <FieldError errors={[errors.email]} />
              </Field>
              <Field data-invalid={!!errors.password}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="password"
                    type={type}
                    placeholder="****"
                    autoComplete="current-password"
                    aria-invalid={!!errors.password}
                    {...register("password")}
                  />
                  <InputGroupAddon>
                    <Lock />
                  </InputGroupAddon>
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      type="button"
                      variant="ghost"
                      aria-label={
                        type === "password"
                          ? "Tampilkan password"
                          : "Sembunyikan password"
                      }
                      onClick={() =>
                        setType(type === "password" ? "text" : "password")
                      }
                    >
                      {type === "password" ? (
                        <EyeClosed className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError errors={[errors.password]} />
              </Field>
              <p className="text-right">
                <Link
                  href="/forgot-password"
                  className="text-primary hover:underline "
                >
                  Lupa kata sandi?
                </Link>
              </p>
              <Field>
                {/* <FieldError errors={[errors.root]} />
                {isPending && <p role="status">Memproses...</p>} */}
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Memproses..." : "Login"}
                </Button>
              </Field>
              <FieldSeparator>atau</FieldSeparator>
              <GoogleButton />
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
};

export default LoginCard;
