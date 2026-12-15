import "./polyfills";
import { Resend } from "@convex-dev/resend";
import { v } from "convex/values";
import { render } from "react-email";
import { components } from "../_generated/api";
import type { ActionCtx } from "../_generated/server";
import { internalAction } from "../_generated/server";
import VerifyEmail from "../emails/verifyEmail";
import VerifyOTP from "../emails/verifyOTP";
import { WelcomeEmail } from "../emails/welcomeEmail";
import { authComponent } from "./comp";

export const resend = new Resend(components.resend, {
  testMode: false,
});

export const sendOTPVerification = async (
  ctx: ActionCtx,
  {
    to,
    code,
  }: {
    to: string;
    code: string;
  }
) => {
  await resend.sendEmail(ctx, {
    from: "Template <otp@mail.rathon.agency>",
    html: await render(<VerifyOTP code={code} />),
    subject: "[Template] Sudo email verification code",
    to,
  });
};

export const sendEmailVerification = async (
  ctx: ActionCtx,
  {
    to,
    url,
  }: {
    to: string;
    url: string;
  }
) => {
  await resend.sendEmail(ctx, {
    from: "Template <verification@mail.rathon.agency>",
    html: await render(<VerifyEmail url={url} />),
    subject: "[Template] Verify your email address",
    to,
  });
};

export const sendWelcomeEmail = internalAction({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const user = await authComponent.getAnyUserById(ctx, userId);
    if (!user) {
      return; // account deleted before the day passed
    }

    await resend.sendEmail(ctx, {
      from: "Constantin <founder@mail.rathon.agency>",
      html: await render(<WelcomeEmail name={user.name} />),
      subject: "Welcome to Template",
      to: user.email,
    });
  },
});
