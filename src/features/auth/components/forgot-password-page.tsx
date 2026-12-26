"use client";
import Link from "next/link";
import ForgotPasswordCard from "./forgot-password-card";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthLayout from "./layout";

const ForgotPasswordPage: React.FC = () => {
  return (
    <AuthLayout
      title="Lupa kata sandi?"
      subtitle="Masukkan email yang terdaftar dan akan kami kirim link resetnya."
    >
      <ForgotPasswordCard />
      <Button variant={"ghost"} asChild>
        <Link href="/login">
          <ArrowLeft /> Kembali ke halaman masuk
        </Link>
      </Button>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
