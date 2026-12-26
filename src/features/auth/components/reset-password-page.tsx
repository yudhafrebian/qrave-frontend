import AuthLayout from "./layout";
import ResetPasswordCard from "./reset-password-card";

const ResetPasswordPage: React.FC = () => {
  return (
    <AuthLayout
      title="Atur ulang kata sandi anda"
      subtitle="Pilih kata sandi baru untuk mengamankan akun Qrave anda."
    >
      <ResetPasswordCard />
    </AuthLayout>
  );
};

export default ResetPasswordPage;
