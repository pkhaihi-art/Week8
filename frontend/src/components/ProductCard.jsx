import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { FavoriteAPI, ViewHistoryAPI, ProductAPI } from "../api";

export default function ProductCard({ p, onViewDetails }) {
    const { user } = useAuth();
    const { addToCart } = useCart();
    const [isFavorite, setIsFavorite] = useState(false);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(false);
    const [addingToCart, setAddingToCart] = useState(false);

    // Kiểm tra sản phẩm có trong yêu thích không
    useEffect(() => {
        if (user && p.id) {
            FavoriteAPI.check(p.id)
                .then(res => setIsFavorite(res.data.isFavorite))
                .catch(err => console.error("Error checking favorite:", err));
        }
    }, [user, p.id]);

    // Lấy thống kê sản phẩm
    useEffect(() => {
        if (p.id) {
            ProductAPI.getStats(p.id)
                .then(res => setStats(res.data))
                .catch(err => console.error("Error getting stats:", err));
        }
    }, [p.id]);

    const handleToggleFavorite = async () => {
        if (!user) return;
        
        setLoading(true);
        try {
            if (isFavorite) {
                await FavoriteAPI.remove(p.id);
                setIsFavorite(false);
            } else {
                await FavoriteAPI.add(p.id);
                setIsFavorite(true);
            }
        } catch (error) {
            console.error("Error toggling favorite:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleViewProduct = () => {
        if (user && p.id) {
            // Thêm vào lịch sử xem
            ViewHistoryAPI.add(p.id).catch(err => console.error("Error adding to view history:", err));
        }
        if (onViewDetails) {
            onViewDetails(p);
        }
    };

    const handleAddToCart = async () => {
        if (!user) {
            alert("Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng");
            return;
        }

        setAddingToCart(true);
        try {
            const result = await addToCart(p.id, 1);
            if (result.success) {
                alert("Đã thêm vào giỏ hàng!");
            } else {
                alert(result.error || "Có lỗi xảy ra");
            }
        } catch (error) {
            alert("Có lỗi xảy ra khi thêm vào giỏ hàng");
        } finally {
            setAddingToCart(false);
        }
    };

    return (
        <div style={{
            border: "1px solid #eee", borderRadius: 12, padding: 12,
            display: "flex", flexDirection: "column", gap: 6,
            position: "relative"
        }}>
            {/* Nút yêu thích */}
            {user && (
                <button
                    onClick={handleToggleFavorite}
                    disabled={loading}
                    style={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        background: "none",
                        border: "none",
                        fontSize: "20px",
                        cursor: "pointer",
                        color: isFavorite ? "#ff4757" : "#ccc"
                    }}
                >
                    {isFavorite ? "❤️" : "🤍"}
                </button>
            )}

            <div style={{ fontWeight: 600, cursor: "pointer" }} onClick={handleViewProduct}>
                {p.title}
            </div>
            <div style={{ color: "#666", fontSize: 14 }}>{p.description}</div>
            <div style={{ marginTop: 6 }}>
                <b>{Number(p.price).toLocaleString()} ₫</b> · {p.category || "—"} · Tồn: {p.stock ?? 0}
            </div>
            
            {/* Thống kê sản phẩm */}
            {stats && (
                <div style={{ 
                    display: "flex", 
                    gap: 12, 
                    fontSize: 12, 
                    color: "#666",
                    marginTop: 4
                }}>
                    <span>👥 {stats.totalBuyers} mua</span>
                    <span>⭐ {stats.averageRating} ({stats.totalReviews} đánh giá)</span>
                    <span>👁️ {stats.totalViews} xem</span>
                    <span>❤️ {stats.totalFavorites} yêu thích</span>
                </div>
            )}

            {/* Nút Add to Cart */}
            <button
                onClick={handleAddToCart}
                disabled={addingToCart || p.stock === 0}
                style={{
                    marginTop: 8,
                    background: p.stock === 0 ? "#ccc" : "#27ae60",
                    color: "white",
                    border: "none",
                    padding: "8px 16px",
                    borderRadius: 6,
                    cursor: p.stock === 0 ? "not-allowed" : "pointer",
                    fontSize: 14,
                    fontWeight: 600,
                    opacity: addingToCart ? 0.7 : 1
                }}
            >
                {addingToCart ? "Đang thêm..." : p.stock === 0 ? "Hết hàng" : "Thêm vào giỏ"}
            </button>
        </div>
    );
}
