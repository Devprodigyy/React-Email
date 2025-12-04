import {
  Body,
  Container,
  Text,
  Section,
  Heading,
  Img,
} from "@react-email/components";
import type { CSSProperties } from "react";


type Props = {
  name?: string;
  email?: string;
  otp?: string;
};

export default function ForgotPasswordCode({
  name = "Eshaan Nair",
  email = "eshaan@gmail.com",
  otp = "88888",
}: Props) {
  return (
    <Body style={main}>
      <Container style={container}>
        {/* Header */}
        <Section style={header}>
          <Heading style={crewText}>CREW®</Heading>
          <Heading style={title}>Update Password</Heading>
        </Section>

        {/* Icon */}
        <Section style={iconWrap}>
          <Img
            src="https://cdn-icons-png.flaticon.com/512/483/483947.png"
            width="120"
            height="120"
            alt="Security"
            style={icon}
          />
        </Section>

        {/* Content */}
        <Section style={content}>
          <Text style={greeting}>Hi {name},</Text>

          <Text style={paragraph}>
            We received a request to reset the password for your CREW™ account (
            {email}). Please use the one-time password (OTP) below to set a new
            password.
          </Text>

          <Section style={otpBox}>
            <Text style={otpText}>{otp.split("").join(" ")}</Text>
          </Section>

          <Text style={timeInfo}>
            This code is valid for the next 4 minutes.
          </Text>

          <Text style={paragraph}>
            Please enter this code in the app to proceed with resetting your
            password.
          </Text>

          <Text style={warning}>
            If you did not request a password reset, please secure your account
            immediately by changing your password and contacting our support
            team.
          </Text>

          <Text style={support}>
            If you need assistance, contact our support team at{" "}
            <b>crew.support@crewtm.com</b>.
          </Text>

          <Text style={closing}>
            Happy gaming,
            <br />
            CREW™ Support Team
          </Text>
        </Section>

        {/* Footer */}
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

/* ====================== STYLES ====================== */

const main: CSSProperties = {
  backgroundColor: "#05060c",
  padding: "30px 0",
  fontFamily: "Arial, Helvetica, sans-serif",
};

const container: CSSProperties = {
  backgroundColor: "#020b18",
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
  marginBottom: "4px",
};

const title: CSSProperties = {
  fontSize: "28px",
  fontWeight: 700,
  color: "#ffffff",
};

const iconWrap: CSSProperties = {
  textAlign: "right",
  marginTop: "-28px",
};

const icon: CSSProperties = {
  opacity: 0.9,
};

const content: CSSProperties = {
  marginTop: "10px",
};

const greeting: CSSProperties = {
  color: "#ffffff",
  fontSize: "16px",
  marginBottom: "10px",
};

const paragraph: CSSProperties = {
  color: "#cbd5e1",
  fontSize: "14px",
  lineHeight: "22px",
};

const otpBox: CSSProperties = {
  backgroundColor: "#041a2c",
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
  color: "#7fa4c7",
  fontSize: "12px",
};

const warning: CSSProperties = {
  marginTop: "14px",
  color: "#ffb36b",
  fontSize: "13px",
};

const support: CSSProperties = {
  marginTop: "14px",
  color: "#9fbce0",
  fontSize: "13px",
};

const closing: CSSProperties = {
  marginTop: "18px",
  color: "#cbd5e1",
  fontSize: "14px",
};

const footer: CSSProperties = {
  borderTop: "1px solid rgba(255,255,255,0.1)",
  marginTop: "28px",
  paddingTop: "16px",
  textAlign: "center",
};

const footerLogo: CSSProperties = {
  color: "#ffffff",
  letterSpacing: "3px",
  fontSize: "20px",
};

const footerText: CSSProperties = {
  color: "#8fa7c4",
  fontSize: "12px",
};

const footerSmall: CSSProperties = {
  color: "#5f7891",
  fontSize: "11px",
};

{
  /* <ForgotPasswordCode
  name="Eshaan Nair"
  email="eshaan@gmail.com"
  otp="88888"
/> */
}
