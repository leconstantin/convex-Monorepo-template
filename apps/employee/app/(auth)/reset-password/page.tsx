import type { Metadata } from "next";
import { NewPasswordForm } from "@/features/auth/reset-password/new";
import Footer from "@/features/footer";
export const metadata: Metadata = {
  title: "Reset pasword",
};
export default function LoginResetPasswordPage() {
  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center py-12">
      <div className="flex w-full max-w-100 flex-col items-center gap-8 px-4">
        <p className="text-base font-bold">Set new password</p>
        <NewPasswordForm />
        <Footer />
      </div>
    </div>
  );
}
