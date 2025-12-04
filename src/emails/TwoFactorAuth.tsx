import {
  Body,
  Container,
  Text,
  Section,
  Heading,
} from "@react-email/components";
import type { CSSProperties } from "react";

type Props = {
  name?: string;
  otp?: string;
};

export default function TwoFactorAuth({
  name = "Eshaan Nair",
  otp = "88888",
}: Props) {
  return (
    <Body style={main}>
      <Container style={container}>
        <Section style={header}>
          <Heading style={crewText}>CREW®</Heading>
          <Heading style={title}>2 Factor Authentication</Heading>
        </Section>

        <Section>
          <Text style={greeting}>Hi {name},</Text>

          <Text style={paragraph}>
            We received a request to log in to your CREW™ account. Please use
            the one-time password (OTP) below to verify your identity.
          </Text>

          <Section style={otpBox}>
            <Text style={otpText}>{otp.split("").join(" ")}</Text>
          </Section>

          <Text style={timeInfo}>
            This code is valid for the next 4 minutes.
          </Text>

          <Text style={paragraph}>
            If you did not request this OTP, please secure your account
            immediately by changing your password and contacting our support
            team.
          </Text>

          <Text style={closing}>
            Happy gaming,
            <br />
            CREW™ Support Team
          </Text>
        </Section>

        <Section style={footer}>
          <Heading style={footerLogo}>CREW</Heading>
          <Text style={footerText}>SKDIV.inc © All rights reserved 2024</Text>
          <Text style={footerSmall}>A Product by SKDIV</Text>
          <Text style={footerSmall}>CONNECT, PLAY, CONQUER.</Text>
        </Section>
      </Container>
    </Body>
  );
}

/* ===== STYLES ===== */

const main: CSSProperties = {
  backgroundColor: "#050b12",
  padding: "30px 0",
  fontFamily: "Arial, Helvetica, sans-serif",
};

const container: CSSProperties = {
  backgroundColor: "#030f19",
  maxWidth: "520px",
  borderRadius: "12px",
  padding: "30px",
};

const header: CSSProperties = { marginBottom: "18px" };

const crewText: CSSProperties = {
  color: "#ffffff",
  fontSize: "14px",
  letterSpacing: "2px",
};

const title: CSSProperties = {
  fontSize: "28px",
  fontWeight: 700,
  color: "#ffffff",
};

const greeting: CSSProperties = { color: "#fff", fontSize: "16px" };

const paragraph: CSSProperties = {
  marginTop: "10px",
  color: "#cbd5e1",
  fontSize: "14px",
};

const otpBox: CSSProperties = {
  backgroundColor: "#041a2c",
  borderRadius: "8px",
  padding: "18px",
  marginTop: "18px",
  textAlign: "center",
};

const otpText: CSSProperties = {
  color: "#2aa7ff",
  fontSize: "32px",
  fontWeight: 700,
};

const timeInfo: CSSProperties = {
  marginTop: "8px",
  color: "#87a8c7",
  fontSize: "12px",
};

const closing: CSSProperties = {
  marginTop: "18px",
  color: "#cbd5e1",
};

const footer: CSSProperties = {
  borderTop: "1px solid rgba(255,255,255,0.1)",
  marginTop: "30px",
  paddingTop: "18px",
  textAlign: "center",
};

const footerLogo: CSSProperties = {
  color: "#ffffff",
  fontSize: "20px",
  letterSpacing: "3px",
};
const footerText: CSSProperties = { color: "#9fbce0", fontSize: "12px" };
const footerSmall: CSSProperties = { color: "#6f8ead", fontSize: "11px" };
