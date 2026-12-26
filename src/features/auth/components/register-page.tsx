import Link from "next/link";
import AuthLayout from "./layout";
import RegisterCard from "./register-card";

const RegisterPage: React.FC = () => {
  return (
    <AuthLayout
      title="Buat akun Anda"
      subtitle="Mulai kelola bisnis Anda dengan akun Qrave yang terverifikasi"
    >
      <RegisterCard />
      <div>
        <p className="text-sm text-muted-foreground">
          Sudah punya akun?{" "}
          <span>
            <Link href="/login" className="text-primary hover:underline">
              Masuk
            </Link>
          </span>
        </p>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;
