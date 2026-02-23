const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");

const app = express();

app.use(bodyParser.json());
app.use(express.static("public"));

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "harunerdogrulcv@gmail.com",
    pass: "tybdwhasvtbvnhrt"
  }
});

app.post("/api/lead", async (req, res) => {
  const { ad, telefon, mesaj } = req.body;

  try {
    await transporter.sendMail({
      from: "harunerdogrulcv@gmail.com",
      to: "harunerdogrulcv@gmail.com",
      subject: "Yeni Keşif Talebi",
      text: `
Yeni Talep:

Ad: ${ad}
Telefon: ${telefon}
Mesaj: ${mesaj}
      `
    });

    console.log("Mail gönderildi");

    res.json({ success: true });

  } catch (error) {
    console.log("Mail hatası:", error);
    res.status(500).json({ error: "Mail gönderilemedi" });
  }
});

app.listen(3000, () => {
  console.log("Server çalışıyor...");
});