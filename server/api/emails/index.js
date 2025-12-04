import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../.env") });
console.log(process.env.RESEND_API_KEY);

// ✅ SAFETY CHECK
if (!process.env.RESEND_API_KEY) {
  console.error("❌ RESEND_API_KEY not loaded from .env");
  process.exit(1);
}

const app = express();
app.use(cors());
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

app.post("/api/email", async (req, res) => {
  try {
    const html = `
      <div style="font-family:Arial, sans-serif;">
        <h1>Hello Kunal</h1>
          <p>Your email system is working successfully.</p>
        <p><b>DevProdigy</b></p>
      </div>
    `;

    const data = await resend.emails.send({
      from: "Dev <onboarding@resend.dev>",
      to: ["kunalwatulkar.professionalwork@gmail.com"],
      subject: "MAIL WORKING",
      html,
    });

    res.json({ success: true, data });
  } catch (error) {
    console.error("EMAIL ERROR:", error);
    res.status(500).json({ success: false, error });
  }
});

app.listen(5000, () =>
  console.log("✅ Backend running at http://localhost:5000")
);

