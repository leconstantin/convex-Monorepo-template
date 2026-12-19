"use client";

import { Button } from "@workspace/ui/components/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@workspace/ui/components/input-otp";
import type { Route } from "next";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Footer from "@/features/footer";
import { authClient } from "@/lib/auth-client";

export function VerifyEmailForm() {
  const router = useRouter();
  const email = useSearchParams().get("email") ?? "";
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [success, setSuccess] = useState("");

  const resendOtp = async () => {
    if (!email) {
      setError(
        "No email address was provided. Return to sign in and try again."
      );
      return;
    }
    setError("");
    setSuccess("");
    setIsResending(true);
    const { error: resendError } =
      await authClient.emailOtp.sendVerificationOtp({
        email,
        type: "email-verification",
      });
    setIsResending(false);
    if (resendError) {
      setError(
        resendError.message ?? "Could not resend the verification code."
      );
      return;
    }
    setSuccess("A new verification code was sent.");
  };

  const verifyOtp = async () => {
    if (!email || otp.length !== 6) {
      setError("Enter the 6-digit verification code.");
      return;
    }
    setIsLoading(true);
    setError("");
    const { error: verifyError } = await authClient.emailOtp.verifyEmail({
      email,
      otp,
    });
    setIsLoading(false);
    if (verifyError) {
      setError(verifyError.message ?? "The verification code is invalid.");
      return;
    }
    router.push("/login" as Route);
  };

  return (
    <div className="flex min-h-dvh w-full flex-col py-12">
      <div className="m-auto flex w-full max-w-100 flex-col items-center gap-8 px-4">
        <div className="flex flex-col gap-1 text-center">
          <h1 className="font-medium">Let's verify your email</h1>
          <p className="text-muted-foreground">
            Enter the 6-digit code sent to{" "}
            <span className="text-foreground font-medium">{email}</span>.
          </p>
        </div>
        <div className="flex w-full flex-col items-center gap-4">
          <InputOTP maxLength={6} onChange={setOtp} value={otp}>
            <InputOTPGroup>
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <InputOTPSlot className="size-12" index={index} key={index} />
              ))}
            </InputOTPGroup>
          </InputOTP>
          {error ? (
            <p className="text-destructive text-sm" role="alert">
              {error}
            </p>
          ) : null}
          {success ? (
            <p className="text-sm text-green-600" role="status">
              {success}
            </p>
          ) : null}
          <Button
            className="w-full rounded-xl"
            disabled={isLoading || otp.length !== 6}
            onClick={verifyOtp}
            size="xl"
          >
            {isLoading ? "Verifying..." : "Verify email"}
          </Button>
          <Button
            className="text-muted-foreground"
            disabled={isResending || !email}
            onClick={resendOtp}
            variant="ghost"
          >
            {isResending ? "Sending..." : "Resend code"}
          </Button>
        </div>
        <Footer />
      </div>
    </div>
  );
}
