import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());


// Configure SMTP transport

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Test SMTP connection
transporter.verify((error, success) => {
  if (error) {
    console.error("SMTP connection failed:", error);
  } else {
    console.log("SMTP server ready to send messages ✅");
  }
}); 

// API endpoint to receive registration form
app.post("/register", async (req, res) => {
  try {
    const data = req.body;
    console.log(data);
    if (!data || !data.email || !data.playerName) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Email template
    const htmlContent = `
      <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Skating Championship Registration</title>
  <style>
    body {
      font-family: 'Poppins', Arial, sans-serif;
      background-color: #f0f6ff;
      color: #333;
      margin: 0;
      padding: 0;
    }
    .email-container {
      max-width: 600px;
      background-color: #ffffff;
      margin: 30px auto;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(0, 0, 50, 0.1);
      overflow: hidden;
    }
    .header {
      background: linear-gradient(135deg, #007bff, #0056d8);
      color: white;
      text-align: center;
      padding: 25px;
    }
    .header h2 {
      margin: 0;
      font-size: 22px;
    }
    .content {
      padding: 25px;
      line-height: 1.6;
    }
    .content h3 {
      color: #0056d8;
      margin-bottom: 15px;
    }
    ul {
      list-style-type: none;
      padding: 0;
    }
    li {
      background: #f4f9ff;
      border-left: 4px solid #007bff;
      margin-bottom: 10px;
      padding: 10px 15px;
      border-radius: 6px;
      font-size: 15px;
    }
    li b {
      color: #003d99;
    }
    .footer {
      text-align: center;
      padding: 20px;
      font-size: 13px;
      color: #777;
      background-color: #f0f6ff;
    }
    .footer p {
      margin: 0;
    }
    .cta {
      text-align: center;
      margin-top: 20px;
    }
    .cta a {
      background-color: #007bff;
      color: white;
      text-decoration: none;
      padding: 10px 18px;
      border-radius: 8px;
      font-weight: bold;
      transition: background 0.3s ease;
    }
    .cta a:hover {
      background-color: #0056d8;
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header">
      <h2>🏁 Skating Championship Registration</h2>
    </div>

    <div class="content">
      <p>Hello <b>${data.playerName}</b>,</p>
      <p>Thank you for registering! Below are your details:</p>

      <ul>
        <li><b>Email:</b> ${data.email}</li>
        <li><b>Phone:</b> ${data.phone}</li>
        <li><b>Date of Birth:</b> ${data.dob}</li>
        <li><b>Gender:</b> ${data.gender}</li>
        <li><b>District:</b> ${data.district}</li>
        <li><b>Blood Group:</b> ${data.bloodGroup}</li>
        <li><b>Chest Number:</b> ${data.chestNumber}</li>
        <li><b>Skate Type:</b> ${data.skateType}</li>
        <li><b>Events:</b> ${data.selectedEvents.join(", ")}</li>
        <li><b>Coach Name:</b> ${data.aadharNumber}</li>
        <li><b>Coach Name:</b> ${data.coachName}</li>
        <li><b>Coach Contact:</b> ${data.coachContact}</li>
        <li><b>Coach Email:</b> ${data.coachEmail}</li>
      </ul>

      <div class="cta">
        <a href="#">View Event Details</a>
      </div>

      <p style="margin-top: 20px;">
        We look forward to seeing you at the event! Stay hydrated, train well, and get ready to shine on the rink!
      </p>

      <p>— <b>Skating Championship Team</b></p>
    </div>

    <div class="footer">
      <p>© 2025 Skating Championship | All rights reserved</p>
    </div>
  </div>
</body>
</html>

    `;

    // Send confirmation email
    await transporter.sendMail({
      from: `"Championship Team" <${process.env.FROM_EMAIL}>`,
      to: data.email,
      bcc: process.env.TO_EMAIL, // Optional - receive admin copy
      subject: "✅ Registration Successful - Skating Championship",
      html: htmlContent,
    });

    console.log(`Email sent to ${data.email}`);
    res.status(200).json({ message: "Registration received and email sent!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ message: "Error processing registration" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
