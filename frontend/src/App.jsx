import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminNewProduct from "./pages/AdminNewProduct";
import ProtectedRoute from "./components/ProtectedRoute";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import Favorites from "./pages/Favorites";
import ViewHistory from "./pages/ViewHistory";
import Cart from "./pages/Cart";
import { useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import CartIcon from "./components/CartIcon";

function AppContent() {
    const { user, logout } = useAuth();

    return (
        <>
            <nav style={{
                display: "flex", gap: 12, padding: 12, borderBottom: "1px solid #eee",
                alignItems: "center", justifyContent: "space-between"
            }}>
                <div style={{ display: "flex", gap: 12 }}>
                    <Link to="/">Sản phẩm</Link>
                    {user && (
                        <>
                            <Link to="/cart">Giỏ hàng</Link>
                            <Link to="/favorites">Yêu thích</Link>
                            <Link to="/view-history">Lịch sử xem</Link>
                        </>
                    )}
                    {user?.role === 'admin' && (
                        <Link to="/admin/new">Thêm sản phẩm</Link>
                    )}
                </div>
                
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    {user && <CartIcon />}
                    {user ? (
                        <>
                            <span>Xin chào, {user.name || user.email}</span>
                            <button onClick={logout} style={{
                                background: "#ff4757",
                                color: "white",
                                border: "none",
                                padding: "4px 8px",
                                borderRadius: 4,
                                cursor: "pointer"
                            }}>
                                Đăng xuất
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Đăng nhập</Link>
                            <Link to="/register">Đăng ký</Link>
                        </>
                    )}
                </div>
            </nav>
            <Routes>
                <Route path="/" element={<Products />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                <Route path="/favorites" element={
                    <ProtectedRoute>
                        <Favorites />
                    </ProtectedRoute>
                } />

                <Route path="/cart" element={
                    <ProtectedRoute>
                        <Cart />
                    </ProtectedRoute>
                } />

                <Route path="/view-history" element={
                    <ProtectedRoute>
                        <ViewHistory />
                    </ProtectedRoute>
                } />

                <Route path="/admin/new" element={
                    <ProtectedRoute role="admin">
                        <AdminNewProduct />
                    </ProtectedRoute>
                } />

                <Route path="*" element={<div style={{ padding: 24 }}>404</div>} />
            </Routes>
        </>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <CartProvider>
                <AppContent />
            </CartProvider>
        </BrowserRouter>
    );
}
