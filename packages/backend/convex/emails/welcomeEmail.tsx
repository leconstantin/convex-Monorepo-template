// biome-ignore-all lint/style/useFilenamingConvention: Convex module paths do not permit hyphens.
// Get the full source code, including the theme and Tailwind config:
// https://github.com/resend/react-email/tree/canary/apps/demo/emails

import {
  Body,
  Column,
  Container,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text,
} from "react-email";
import { env } from "../_generated/server";

const baseUrl = `https://${env.SITE_URL}`;
interface WelcomeEmailProps {
  name: string;
}

export const WelcomeEmail = ({ name }: WelcomeEmailProps) => {
  const companyName = "Template";
  const url = "https://Template.vercel.app/";

  return (
    <Tailwind>
      <Html>
        <Body className="bg-bg-2 font-14 m-0 p-0 font-sans">
          <Preview>Let&apos;s find you something good to eat</Preview>
          <Container className="bg-bg mx-auto max-w-160">
            <Section className="mobile:px-4 px-6 py-6">
              <Img
                alt={`${companyName} logo`}
                className="block"
                height="32"
                src={`${baseUrl}/favicon.ico`}
                width="32"
              />
            </Section>
            <Section className="mobile:px-4 mobile:pt-10 mobile:pb-8 px-6 pt-16 pb-12">
              <Section align="left" className="mobile:!max-w-full max-w-122.5">
                <Text className="mobile:!max-w-full font-56 font-condensed mobile:font-40 text-fg m-0 max-w-122.5 uppercase">
                  Welcome to {companyName}
                </Text>
                <Text className="mobile:!max-w-full font-14 text-fg-2 m-0 mt-10 max-w-122.5 font-sans">
                  It works like a conversation: tell {companyName} what
                  you&apos;re craving, where you are, or how you&apos;re
                  feeling, and it&apos;ll find restaurants nearby that you can
                  order from, right inside the chat.
                </Text>
              </Section>
            </Section>
            <Section className="mobile:px-4 px-6">
              <Img
                alt="cover"
                className="block w-full max-w-148"
                src={`${baseUrl}/opengraph-image.png`}
                width={592}
              />
            </Section>

            <Section className="mobile:px-4 mobile:pt-10 mobile:pb-8 px-6 pt-16 pb-12">
              <Text className="mobile:!max-w-full font-11 text-muted m-0 max-w-77.5 font-sans">
                {name}, welcome aboard. However you like to eat, a quick weekday
                lunch, something new to try, dinner for the group, just ask.
              </Text>
            </Section>

            <Section className="mobile:px-4 mobile:pb-10 px-6 pb-14">
              <Text className="font-32 font-condensed mobile:font-24 text-fg m-0 uppercase">
                Get started
              </Text>

              <Section className="mobile:py-8 border-b border-[#737373] py-10">
                <Text className="font-20 font-condensed text-fg mb-4">
                  Tell us what you&apos;re craving
                </Text>
                <Text className="font-14 text-fg-2 m-0 my-3 font-sans">
                  Type a craving, a cuisine, or just &quot;I&apos;m hungry&quot;
                  {companyName} finds restaurants near you that are open for
                  pickup or delivery.
                </Text>
                <Link className="font-15 text-fg font-sans" href={url}>
                  Start a chat
                </Link>
              </Section>

              <Section className="mobile:py-8 border-b border-[#737373] py-10">
                <Text className="font-20 font-condensed text-fg mb-4">
                  Order without leaving the chat
                </Text>
                <Text className="font-14 text-fg-2 m-0 my-3 font-sans">
                  Found something good? Place the order right there, no extra
                  apps, no extra tabs.
                </Text>
                <Link className="font-15 text-fg font-sans" href={url}>
                  Browse restaurants
                </Link>
              </Section>

              <Section className="mobile:pt-10 pt-14">
                <Text className="font-15 text-fg m-0 font-sans">
                  Own a restaurant?
                </Text>
                <Text className="mobile:!max-w-full font-13 text-fg-2 m-0 mt-0.5 max-w-122.5 font-sans">
                  List your menu on {companyName} and get discovered by people
                  searching nearby. It&apos;s available on the Pro plan{" "}
                  <Link className="text-fg-2" href={url}>
                    learn more
                  </Link>
                  .
                </Text>
              </Section>
            </Section>

            {/* Footer */}
            <Section className="mobile:px-4 mobile:py-12 border-t border-[#737373] px-6 py-16">
              <Text className="font-13 text-fg-2 m-0 max-w-[320px] font-sans">
                {companyName} is a faster way to decide what to eat, ask, get
                real restaurant picks nearby, and order without leaving the
                chat.
              </Text>
              <Row align="left">
                <Column className="w-full align-top">
                  <Section align="left" className="mt-8 w-38">
                    <Row align="left">
                      <Column className="w-5 pr-6">
                        <Link
                          className="inline-block"
                          href="https://example.com/"
                        >
                          X
                        </Link>
                      </Column>
                      <Column className="w-5 pr-6">
                        <Link
                          className="inline-block"
                          href="https://example.com/"
                        >
                          Instagram
                        </Link>
                      </Column>
                      <Column className="w-5 pr-6">
                        <Link
                          className="inline-block"
                          href="https://example.com/"
                        >
                          TikTok
                        </Link>
                      </Column>
                      <Column className="w-5">
                        <Link
                          className="inline-block"
                          href="https://example.com/"
                        >
                          LinkedIn
                        </Link>
                      </Column>
                    </Row>
                  </Section>
                </Column>
              </Row>
              <Row align="left">
                <Column className="w-full pt-8 align-top">
                  <Text className="font-11 text-fg-2 m-0 font-sans">
                    123 Market Street, Floor 1
                    <br />
                    Kigali City, RWANDA
                  </Text>
                </Column>
              </Row>
            </Section>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  );
};
