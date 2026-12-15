// biome-ignore-all lint/style/useFilenamingConvention: Convex module paths do not permit hyphens.
import { Heading, Link, Text } from "react-email";
import { BaseEmail, styles } from "./components/BaseEmail";

interface VerifyEmailProps {
  brandLogoUrl?: string;
  brandName?: string;
  brandTagline?: string;
  url: string;
}

export default function VerifyEmail({
  url,
  brandName,
  brandTagline,
  brandLogoUrl,
}: VerifyEmailProps) {
  return (
    <BaseEmail
      brandLogoUrl={brandLogoUrl}
      brandName={brandName}
      brandTagline={brandTagline}
      previewText="Verify your email address"
    >
      <Heading style={styles.h1}>Verify your email</Heading>
      <Link
        href={url}
        style={{
          ...styles.link,
          display: "block",
          marginBottom: "16px",
        }}
        target="_blank"
      >
        Click here to verify your email address
      </Link>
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
