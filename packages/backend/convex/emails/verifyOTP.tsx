// biome-ignore-all lint/style/useFilenamingConvention: Convex module paths do not permit hyphens.
import { Heading, Text } from "react-email";
import { BaseEmail, styles } from "./components/BaseEmail";

interface VerifyOTPProps {
  brandLogoUrl?: string;
  brandName?: string;
  brandTagline?: string;
  code: string;
}

export default function VerifyOTP({
  code,
  brandName,
  brandTagline,
  brandLogoUrl,
}: VerifyOTPProps) {
  return (
    <BaseEmail
      brandLogoUrl={brandLogoUrl}
      brandName={brandName}
      brandTagline={brandTagline}
      previewText="Your verification code"
    >
      <Heading style={styles.h1}>Please verify your identity,</Heading>
      <Text style={styles.text}>
        Enter this verification code to verify your email address:
      </Text>
      <code style={styles.code}>{code}</code>
      <Text
        style={{
          ...styles.text,
          color: "#ababab",
          marginBottom: "16px",
          marginTop: "14px",
        }}
      >
        If you didn&apos;t create an account, you can safely ignore this email.
      </Text>
    </BaseEmail>
  );
}
