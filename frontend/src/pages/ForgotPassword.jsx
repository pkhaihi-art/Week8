import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [msg, setMsg] = useState("");

    const handleSendOtp = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/auth/forgot-password", { email });
            setMsg(res.data.msg);
            setStep(2);
        } catch (e) {
            setMsg(e.response?.data?.msg || "Lỗi gửi OTP");
        }
    };

    const handleResetPassword = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/auth/reset-password", {
                email, otp, newPassword
            });
            setMsg(res.data.msg);
            setStep(3);
        } catch (e) {
            setMsg(e.response?.data?.msg || "Lỗi đặt lại mật khẩu");
        }
    };

    return (
        <div style={{ maxWidth: 400, margin: "20px auto" }}>
            <h2>Quên mật khẩu</h2>
            <p style={{ color: "green" }}>{msg}</p>

            {step === 1 && (
                <>
                    <input
                        type="email"
                        placeholder="Nhập email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{ width: "100%", padding: 8, marginBottom: 12 }}
                    />
                    <button onClick={handleSendOtp}>Gửi OTP</button>
                </>
            )}

            {step === 2 && (
                <>
                    <input
                        type="text"
                        placeholder="Nhập OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        style={{ width: "100%", padding: 8, marginBottom: 12 }}
                    />
                    <input
                        type="password"
                        placeholder="Mật khẩu mới"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        style={{ width: "100%", padding: 8, marginBottom: 12 }}
                    />
                    <button onClick={handleResetPassword}>Đặt lại mật khẩu</button>
                </>
            )}

            {step === 3 && <p>Mật khẩu đã được đổi thành công. Vui lòng đăng nhập lại.</p>}
        </div>
    );
}
