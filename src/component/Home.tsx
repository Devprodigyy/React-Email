export default function Home() {
  const sendEmail = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/email", {
        method: "POST",
      });

      const data = await response.json();
      if (data.success) {
        alert("✅ Email sent successfully!");
      } else {
        alert("❌ Failed to send email");
        console.log(data.error);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Something went wrong!");
    }
  };

  return (
    <main style={{ padding: "2rem" }}>
      <button onClick={sendEmail} style={{ padding: "10px 20px", fontSize: "16px" }}>
        Send Test Email
      </button>
    </main>
  );
}
