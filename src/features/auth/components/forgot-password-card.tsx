"use client";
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
  InputGroupInput,
} from "@/components/ui/input-group";
import { CheckCircle, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { forgotPasswordSchema, ForgotPasswordValues } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForgotPasswordRequestMutation } from "../api/auth.query";
import { setServerError } from "@/lib/server-error";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Alert, AlertTitle } from "@/components/ui/alert";

const ForgotPasswordCard = () => {
  const [status, setStatus] = useState<"form" | "submited">("form");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const { mutate, isPending } = useForgotPasswordRequestMutation();

  const onSubmit = ({ email }: ForgotPasswordValues) => {
    mutate(email, {
      onError: (error) =>
        setServerError(error, setError, { fields: ["email"] }),
      onSuccess: () => {
        setStatus("submited");
      },
    });
  };

  return (
    <Card className="w-full max-w-sm">
      <CardContent>
        {status === "form" ? (
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <FieldSet>
              <FieldGroup>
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
              </FieldGroup>
              <Field>
                <Button type="submit" disabled={isPending}>
                  {isPending
                    ? "Mengirim link..."
                    : "Kirim link reset kata sandi"}
                </Button>
              </Field>
            </FieldSet>
          </form>
        ) : (
          <Alert className="border-green-800 bg-green-100 text-green-800">
            <CheckCircle />
            <AlertTitle>
              Jika akun cocok dengan email tersebut, instruksi reset akan
              dikirimkan.
            </AlertTitle>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};

export default ForgotPasswordCard;
