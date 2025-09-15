import { useState } from "react";
import { AuthAPI } from "../api";

export default function Register() {
    const [form, setForm] = useState({ email: "", password: "", name: "", role: "user" });
    const [msg, setMsg] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        setMsg("");
        try {
            await AuthAPI.register(form);
            setMsg("Đăng ký thành công! Hãy đăng nhập.");
        } catch (e) {
            setMsg(e.response?.data?.msg || e.message);
        }
    };

    return (
        <div className="page" style={{ maxWidth: 420, margin: "40px auto" }}>
            <h2>Đăng ký</h2>
            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <input placeholder="Tên" value={form.name}
                       onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input placeholder="Email" type="email" value={form.email}
                       onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <input placeholder="Mật khẩu" type="password" value={form.password}
                       onChange={(e) => setForm({ ...form, password: e.target.value })} />
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="user">User</option>
                    <option value="admin">Admin (test)</option>
                </select>
                <button type="submit">Tạo tài khoản</button>
            </form>
            {msg && <p style={{ marginTop: 12 }}>{msg}</p>}
        </div>
    );
}
