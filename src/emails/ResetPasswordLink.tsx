import {
  Body,
  Container,
  Text,
  Section,
  Heading,
  Button,
} from "@react-email/components";
import type { CSSProperties } from "react";


type Props = {
  name?: string;
  resetUrl?: string;
};

export default function ResetPasswordLink({
  name = "Eshaan Nair",
  resetUrl = "https://crewtm.com/reset",
}: Props) {
  return (
    <Body style={main}>
      <Container style={container}>

        <Section style={header}>
          <Heading style={crewText}>CREW®</Heading>
          <Heading style={title}>Password Reset</Heading>
        </Section>

        <Section>
          <Text style={greeting}>Hi {name},</Text>

          <Text style={paragraph}>
            We received a request to reset your password. Click the link below
            to set a new password.
          </Text>

          <Button href={resetUrl} style={cta}>
            Reset Password
          </Button>

          <Text style={paragraph}>
            If you didn't request this, you can safely ignore this email.
          </Text>

          <Text style={closing}>
            Happy gaming,
            <br />
            CREW™ Support Team
          </Text>
        </Section>

        <Section style={footer}>
          <Heading style={footerLogo}>CREW</Heading>
          <Text style={footerText}>
            SKDIV.inc © All rights reserved 2024
          </Text>
          <Text style={footerSmall}>A Product by SKDIV</Text>
          <Text style={footerSmall}>CONNECT, PLAY, CONQUER.</Text>
        </Section>

      </Container>
    </Body>
  );
}

/* ===== STYLES ===== */

const main: CSSProperties = {
  backgroundColor: "#031905",
  padding: "30px 0",
  fontFamily: "Arial, Helvetica, sans-serif",
};

const container: CSSProperties = {
  backgroundColor: "#062c0d",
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
  color: "#cdebd1",
  fontSize: "14px",
};

const cta: CSSProperties = {
  marginTop: "16px",
  display: "inline-block",
  backgroundColor: "#1fae63",
  color: "#ffffff",
  padding: "12px 20px",
  borderRadius: "6px",
  fontWeight: 600,
  textDecoration: "none",
};

const closing: CSSProperties = {
  marginTop: "18px",
  color: "#cdebd1",
};

const footer: CSSProperties = {
  borderTop: "1px solid rgba(255,255,255,0.1)",
  marginTop: "30px",
  paddingTop: "18px",
  textAlign: "center",
};

const footerLogo: CSSProperties = { color: "#fff", fontSize: "20px", letterSpacing: "3px" };
const footerText: CSSProperties = { color: "#8ad4a8", fontSize: "12px" };
const footerSmall: CSSProperties = { color: "#6ca98a", fontSize: "11px" };
