// biome-ignore-all lint/style/useFilenamingConvention: Convex module paths do not permit hyphens.
import { Heading, Link, Text } from "react-email";
import { BaseEmail, styles } from "./components/BaseEmail";

interface MagicLinkEmailProps {
  brandLogoUrl?: string;
  brandName?: string;
  brandTagline?: string;
  url: string;
}

export default function MagicLinkEmail({
  url,
  brandName,
  brandTagline,
  brandLogoUrl,
}: MagicLinkEmailProps) {
  return (
    <BaseEmail
      brandLogoUrl={brandLogoUrl}
      brandName={brandName}
      brandTagline={brandTagline}
      previewText="Sign in with this magic link"
    >
      <Heading style={styles.h1}>Sign in</Heading>
      <Link
        href={url}
        style={{
          ...styles.link,
          display: "block",
          marginBottom: "16px",
        }}
        target="_blank"
      >
        Click here to sign in with this magic link
      </Link>
      <Text
        style={{
          ...styles.text,
          color: "#ababab",
          marginBottom: "16px",
          marginTop: "14px",
        }}
      >
        If you didn&apos;t try to sign in, you can safely ignore this email.
      </Text>
    </BaseEmail>
  );
}
