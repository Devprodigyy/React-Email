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
  ctaUrl?: string;
};

export default function PendingProfileCreation({
  name = "Eshaan Nair",
  ctaUrl = "https://crewtm.com/profile",
}: Props) {
  return (
    <Body style={main}>
      <Container style={container}>

        <Section style={header}>
          <Heading style={crewText}>CREW®</Heading>
          <Heading style={title}>Profile Completion</Heading>
        </Section>

        <Section style={content}>
          <Text style={greeting}>Hi {name},</Text>

          <Text style={paragraph}>
            We noticed you haven't finished creating your Crew profile yet,
            and we're excited to see you make the most of the app!
          </Text>

          <Text style={paragraph}>
            It only takes a few minutes to complete your profile. Click below to
            pick up where you left off.
          </Text>

          <Button href={ctaUrl} style={cta}>
            Complete Profile
          </Button>

          <Text style={closing}>
            Let's get you back in the game.
            <br /><br />
            Crew™ Support Team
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
  backgroundColor: "#02060d",
  padding: "30px 0",
  fontFamily: "Arial, Helvetica, sans-serif",
};

const container: CSSProperties = {
  backgroundColor: "#081a2f",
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

const content: CSSProperties = { marginTop: "10px" };

const greeting: CSSProperties = {
  color: "#ffffff",
  fontSize: "16px",
};

const paragraph: CSSProperties = {
  marginTop: "10px",
  color: "#cbd5e1",
  fontSize: "14px",
  lineHeight: "22px",
};

const cta: CSSProperties = {
  marginTop: "16px",
  display: "inline-block",
  backgroundColor: "#0099ff",
  color: "#ffffff",
  padding: "12px 20px",
  borderRadius: "6px",
  fontWeight: 600,
  textDecoration: "none",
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

/* reuse footer styles */
const footerLogo: CSSProperties = { color: "#fff", fontSize: "20px", letterSpacing: "3px" };
const footerText: CSSProperties = { color: "#9fbce0", fontSize: "12px" };
const footerSmall: CSSProperties = { color: "#6f8ead", fontSize: "11px" };
