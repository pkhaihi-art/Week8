const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const sendMail = require("../utils/mailer");
const PasswordToken = require("../models/PasswordToken");

/**
 * Đăng ký tài khoản
 */
exports.register = async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    // Kiểm tra email tồn tại chưa
    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(400).json({ msg: "Email đã tồn tại" });
    }

    // Hash mật khẩu
    const hash = await bcrypt.hash(password, 10);

    // Tạo user mới
    const user = await User.create({
      email,
      password_hash: hash,
      name,
      role: role || "user", // mặc định là user
    });

    // Gửi email xác nhận (tùy chọn)
    await sendMail(email, "Xác thực tài khoản", "Bạn đã đăng ký thành công!");

    res.status(201).json({
      msg: "Đăng ký thành công",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (e) {
    console.error("Lỗi đăng ký:", e);
    res.status(500).json({ error: e.message });
  }
};

/**
 * Đăng nhập
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ msg: "Sai email hoặc mật khẩu" });
    }

    // So sánh mật khẩu
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ msg: "Sai email hoặc mật khẩu" });
    }

    // Tạo token chứa id và role
    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
    );

    res.json({
      msg: "Đăng nhập thành công",
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (e) {
    console.error("Lỗi đăng nhập:", e);
    res.status(500).json({ error: e.message });
  }
};

/**
 * Quên mật khẩu - Gửi OTP qua email
 */
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ msg: "Email không tồn tại" });
    }

    // Tạo OTP 6 số
    const otp = Math.floor(100000 + Math.random() * 900000);

    // Gửi OTP qua email
    await sendMail(email, "Mã OTP đặt lại mật khẩu", `Mã OTP của bạn là: ${otp}`);

    // Trả về OTP (chỉ để test, không dùng trong production)
    res.json({
      msg: "OTP đã được gửi qua email",
      otp,
    });
  } catch (e) {
    console.error("Lỗi gửi OTP:", e);
    res.status(500).json({ error: e.message });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ msg: "Email không tồn tại" });

    // Sinh OTP 6 chữ số
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 phút

    await PasswordToken.create({
      user_id: user.id,
      token: otp,
      type: "RESET",
      expires_at: expiresAt
    });

    await sendMail(email, "Mã OTP đặt lại mật khẩu", `Mã OTP của bạn là: ${otp}`);

    res.json({ msg: "OTP đã gửi qua email. Hết hạn sau 10 phút." });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ msg: "Email không tồn tại" });

    const tokenRecord = await PasswordToken.findOne({
      where: {
        user_id: user.id,
        token: otp,
        type: "RESET",
        used: false,
        expires_at: { [Op.gt]: new Date() }
      }
    });

    if (!tokenRecord) return res.status(400).json({ msg: "OTP không hợp lệ hoặc đã hết hạn" });

    // Hash mật khẩu mới
    const hash = await bcrypt.hash(newPassword, 10);
    await user.update({ password_hash: hash });

    // Đánh dấu OTP đã sử dụng
    await tokenRecord.update({ used: true });

    res.json({ msg: "Mật khẩu đã được đặt lại thành công" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};