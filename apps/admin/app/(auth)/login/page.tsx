import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { PasswordSignInForm } from "@/features/auth/login/password";
import Footer from "@/features/footer";
export const metadata: Metadata = {
  title: "Login",
};
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const accessDenied = params.error === "access_denied";
  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center py-12">
      <div className="flex w-full max-w-100 flex-col items-center gap-8 px-4">
        <p className="text-muted-foreground text-base font-bold">
          Log in or{" "}
          <Link
            className="text-foreground decoration-muted-foreground underline decoration-[0.2px] underline-offset-3"
            href="/signup"
          >
            Get started
          </Link>
          {"  "}on {siteConfig.name}
        </p>
        <div className="flex w-full flex-col gap-4">
          {accessDenied ? (
            <p className="text-destructive text-center text-sm" role="alert">
              Your role does not have access to this application.
            </p>
          ) : null}
          <PasswordSignInForm />
          <Link
            className="text-muted-foreground mt-2 text-center"
            href="/reset-password/request"
          >
            Forgot password?
          </Link>
        </div>
        <Footer />
      </div>
    </div>
  );
}
