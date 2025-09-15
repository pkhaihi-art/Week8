const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // Gmail của bạn
    pass: process.env.EMAIL_PASS, // App Password (16 ký tự), KHÔNG dùng mật khẩu Gmail thường
  },
});

async function sendMail(to, subject, text) {
  try {
    const info = await transporter.sendMail({
      from: `"Ecommerce Shop" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
    });
    console.log("Email sent: ", info.response);
    return info;
  } catch (error) {
    console.error("Gửi email lỗi:", error);
    throw new Error("Không thể gửi email");
  }
}

module.exports = sendMail;
