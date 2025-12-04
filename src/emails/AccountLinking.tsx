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
  email?: string;
  otp?: string;
};

export default function AccountLinking({
  name = "Eshaan Nair",
  email = "eshaan@gmail.com",
  otp = "88888",
}: Props) {
  return (
    <Body style={main}>
      <Container style={container}>
        <Section style={header}>
          <Heading style={crewText}>CREW®</Heading>
          <Heading style={title}>Link your Account</Heading>
        </Section>

        <Section style={content}>
          <Text style={greeting}>Hi {name},</Text>

          <Text style={paragraph}>
            You recently attempted to link your CREW™ account with an external
            service (Apple/Google) using the email address <b>{email}</b>.
          </Text>

          <Text style={paragraph}>
            Please verify this email address matches the one registered in our
            system to complete the account linking process by entering the
            provided OTP in the application.
          </Text>

          <Section style={otpBox}>
            <Text style={otpText}>{otp.split("").join(" ")}</Text>
          </Section>

          <Text style={timeInfo}>
            This OTP is valid for the next 4 minutes.
          </Text>

          <Text style={closing}>
            Happy gaming,
            <br />
            Crew™ Support Team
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

/* ================= TYPESAFE STYLES ================= */

const main: CSSProperties = {
  backgroundColor: "#070b12",
  padding: "30px 0",
  fontFamily: "Arial, Helvetica, sans-serif",
};

const container: CSSProperties = {
  backgroundColor: "#021a1f",
  maxWidth: "500px",
  borderRadius: "12px",
  padding: "28px",
};

const header: CSSProperties = {
  marginBottom: "20px",
};

const crewText: CSSProperties = {
  color: "#ffffff",
  fontSize: "14px",
  letterSpacing: "2px",
  marginBottom: "4px",
};

const title: CSSProperties = {
  fontSize: "28px",
  color: "#ffffff",
  fontWeight: 700,
};

const content: CSSProperties = {
  marginTop: "20px",
};

const greeting: CSSProperties = {
  color: "#ffffff",
  fontSize: "16px",
  marginBottom: "10px",
};

const paragraph: CSSProperties = {
  color: "#cfd7e1",
  fontSize: "14px",
  lineHeight: "22px",
};

const otpBox: CSSProperties = {
  backgroundColor: "#04141d",
  borderRadius: "8px",
  padding: "18px",
  marginTop: "20px",
  marginBottom: "10px",
  textAlign: "center",
};

const otpText: CSSProperties = {
  color: "#2aa7ff",
  fontSize: "32px",
  fontWeight: 700,
};


const timeInfo: CSSProperties = {
  color: "#8aa3b4",
  fontSize: "12px",
  marginTop: "8px",
};

const closing: CSSProperties = {
  marginTop: "18px",
  color: "#cfd7e1",
  fontSize: "14px",
};

const footer: CSSProperties = {
  borderTop: "1px solid rgba(255,255,255,0.1)",
  marginTop: "30px",
  paddingTop: "16px",
  textAlign: "center",
};

const footerLogo: CSSProperties = {
  color: "#ffffff",
  letterSpacing: "3px",
  fontSize: "20px",
};

const footerText: CSSProperties = {
  color: "#9fb2c3",
  fontSize: "12px",
};

const footerSmall: CSSProperties = {
  color: "#6d8798",
  fontSize: "11px",
};

//  <AccountLinking
//   name="Eshaan Nair"
//   email="eshaan@gmail.com"
//   otp="88888"
//   />
