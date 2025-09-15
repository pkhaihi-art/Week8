import { useState } from "react";
import { ProductAPI } from "../api";

export default function AdminNewProduct() {
    const [form, setForm] = useState({
        title: "", description: "", price: "", category: "", stock: 0
    });
    const [msg, setMsg] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        setMsg("");
        try {
            const payload = {
                ...form,
                price: Number(form.price || 0),
                stock: Number(form.stock || 0),
            };
            await ProductAPI.create(payload);
            setMsg("Đã tạo sản phẩm!");
            setForm({ title: "", description: "", price: "", category: "", stock: 0 });
        } catch (e) {
            setMsg(e.response?.data?.msg || e.message);
        }
    };

    return (
        <div className="page" style={{ maxWidth: 520, margin: "30px auto" }}>
            <h2>Thêm sản phẩm (Admin)</h2>
            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <input placeholder="Tên sản phẩm" value={form.title}
                       onChange={(e) => setForm({ ...form, title: e.target.value })} />
                <textarea placeholder="Mô tả" value={form.description}
                          onChange={(e) => setForm({ ...form, description: e.target.value })} />
                <input placeholder="Giá" type="number" value={form.price}
                       onChange={(e) => setForm({ ...form, price: e.target.value })} />
                <input placeholder="Danh mục" value={form.category}
                       onChange={(e) => setForm({ ...form, category: e.target.value })} />
                <input placeholder="Tồn kho" type="number" value={form.stock}
                       onChange={(e) => setForm({ ...form, stock: e.target.value })} />
                <button type="submit">Tạo</button>
            </form>
            {msg && <p style={{ marginTop: 12 }}>{msg}</p>}
        </div>
    );
}
