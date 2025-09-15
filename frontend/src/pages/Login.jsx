import { useState } from "react";
import { AuthAPI } from "../api";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [msg, setMsg] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setMsg("");
        try {
            const res = await AuthAPI.login(form);
            login(res.data.user, res.data.token);
            navigate("/");
        } catch (e) {
            setMsg(e.response?.data?.msg || e.message);
        }
    };

    return (
        <div className="page" style={{ maxWidth: 420, margin: "40px auto" }}>
            <h2>Đăng nhập</h2>
            {msg && <p style={{ color: "red" }}>{msg}</p>}

            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <input
                    placeholder="Email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <input
                    placeholder="Mật khẩu"
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button type="submit">Đăng nhập</button>
            </form>

            <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 4 }}>
                <span>
                    Chưa có tài khoản? <Link to="/register">Đăng ký</Link>
                </span>
                <Link to="/forgot-password" style={{ color: "blue" }}>
                    Quên mật khẩu?
                </Link>
            </div>
        </div>
    );
}
