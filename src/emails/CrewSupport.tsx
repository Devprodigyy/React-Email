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
};

export default function CrewSupport({ name = "Eshaan Nair" }: Props) {
  return (
    <Body style={main}>
      <Container style={container}>

        <Section style={header}>
          <Heading style={crewText}>CREW®</Heading>
          <Heading style={title}>Support</Heading>
        </Section>

        <Section style={content}>
          <Text style={greeting}>Hi {name},</Text>

          <Text style={paragraph}>
            Thank you for reaching out to CREW™ Support!
          </Text>

          <Text style={paragraph}>
            We've received your message and our team is reviewing it. Whether you've
            shared feedback or reported an issue, we want you to know that your input
            is incredibly valuable to us. We're always working to make CREW™ better
            for our community, and your voice helps shape that journey.
          </Text>

          <Text style={paragraph}>
            A member of our support team will get back to you within
            the requested time period to assist with your query.
          </Text>

          <Text style={paragraph}>
            We appreciate your patience and commitment to CREW™!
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
  backgroundColor: "#02060d",
  padding: "30px 0",
  fontFamily: "Arial, Helvetica, sans-serif",
};

const container: CSSProperties = {
  backgroundColor: "#041a2c",
  maxWidth: "520px",
  borderRadius: "12px",
  padding: "30px",
};

const header: CSSProperties = {
  marginBottom: "18px",
};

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

const content: CSSProperties = {
  marginTop: "10px",
};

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

const closing: CSSProperties = {
  marginTop: "16px",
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
  letterSpacing: "3px",
  fontSize: "20px",
};

const footerText: CSSProperties = {
  color: "#9fbce0",
  fontSize: "12px",
};

const footerSmall: CSSProperties = {
  color: "#6f8ead",
  fontSize: "11px",
};
