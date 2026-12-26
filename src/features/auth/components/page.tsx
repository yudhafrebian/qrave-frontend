
import LoginCard from "./login-card";
import Link from "next/link";
import AuthLayout from "./layout";

const LoginPage = () => {
  return (
    <AuthLayout
      title="Selamat datang kembali"
      subtitle="Masuk ke akun Qrave Anda untuk melanjutkan."
    >
      <LoginCard />
      <div>
        <p className="text-sm text-muted-foreground">
          Belum punya akun?{" "}
          <span>
            <Link href="/register" className="text-primary hover:underline">
              Daftar
            </Link>
          </span>
        </p>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
