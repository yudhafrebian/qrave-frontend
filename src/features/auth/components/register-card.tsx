"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { useForm } from "react-hook-form";
import { registerSchema, RegisterValues } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { setServerError } from "@/lib/server-error";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  AlertTriangle,
  CheckCircle,
  Eye,
  EyeClosed,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  useRegisterMutation,
  useResendVerificationMutation,
} from "../api/auth.query";
import { Spinner } from "@/components/ui/spinner";
import { useResendCountdown } from "../hooks/use-resend-countdown";

const RegisterCard = () => {
  const [type, setType] = useState<"password" | "text">("password");
  const [emailBody, setEmailBody] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const { countdown, canResend, startCountdown } = useResendCountdown();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });
  const { mutate, isPending } = useRegisterMutation();
  const { mutate: mutateResend, isPending: isPendingResend } =
    useResendVerificationMutation();

  const onSubmit = (values: RegisterValues) => {
    mutate(values, {
      onSuccess: () => {
        setIsSubmitted(true);
        setEmailBody(values.email);
        startCountdown();
      },
      onError: (error: unknown) => {
        setServerError(error, setError, {
          fields: ["name", "email", "password"],
          messages: {
            validation_failed: "Periksa kembali data yang kamu masukkan.",
          },
        });
      },
    });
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
        {!isSubmitted ? (
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <FieldSet>
              <FieldGroup>
                {errors.root && (
                  <Field data-invalid={!!errors.root}>
                    <Alert className="border-destructive bg-destructive/10 text-destructive">
                      <AlertTriangle />
                      <AlertTitle>{errors.root.message}</AlertTitle>
                    </Alert>
                  </Field>
                )}

                <Field data-invalid={!!errors.name}>
                  <FieldLabel htmlFor="name">Nama Lengkap</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="name"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      type="text"
                      placeholder="Nama lengkap"
                      {...register("name")}
                    />
                    <InputGroupAddon>
                      <User />
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldError errors={[errors.name]} />
                </Field>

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
                      autoComplete="new-password"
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

                <Field>
                  <Button type="submit" disabled={isPending}>
                    {isPending && <Spinner />}
                    {isPending ? "Memproses..." : "Daftar"}
                  </Button>
                </Field>
                <p className="text-xs text-muted-foreground">
                  Dengan membuat akun, Anda menyetujui{" "}
                  <Link className="underline text-foreground" href={"#"}>
                    Ketentuan Layanan
                  </Link>{" "}
                  dan{" "}
                  <Link className="underline text-foreground" href={"#"}>
                    Kebijakan Transaksi
                  </Link>{" "}
                  Qrave.
                </p>
              </FieldGroup>
            </FieldSet>
          </form>
        ) : (
          <div className="flex flex-col gap-2">
            <Alert className="border-green-800 bg-green-100 text-green-800">
              <CheckCircle />
              <AlertTitle>Periksa email Anda</AlertTitle>
              <AlertDescription>
                Jika pendaftaran dapat diproses, kami akan mengirimkan instruksi
                verifikasi ke alamat email tersebut.
              </AlertDescription>
            </Alert>

            <Button asChild>
              <Link href="/login">Kembali ke halaman masuk</Link>
            </Button>
            <Button
              disabled={!canResend || isPendingResend}
              variant={"outline"}
              onClick={resendVerification}
            >
              {isPendingResend
                ? "Mengirim..."
                : canResend
                  ? "Kirim ulang email verifikasi"
                  : `Tunggu ${countdown} detik untuk kirim ulang email`}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RegisterCard;
