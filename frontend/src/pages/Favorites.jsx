import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { FavoriteAPI } from "../api";
import ProductCard from "../components/ProductCard";

export default function Favorites() {
    const { user } = useAuth();
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        if (user) {
            loadFavorites();
        }
    }, [user, page]);

    const loadFavorites = async () => {
        try {
            setLoading(true);
            const response = await FavoriteAPI.list({ page, limit: 10 });
            setFavorites(response.data.favorites);
            setTotalPages(response.data.totalPages);
        } catch (error) {
            console.error("Error loading favorites:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveFavorite = async (productId) => {
        try {
            await FavoriteAPI.remove(productId);
            // Reload favorites
            loadFavorites();
        } catch (error) {
            console.error("Error removing favorite:", error);
        }
    };

    if (!user) {
        return (
            <div style={{ padding: 24, textAlign: "center" }}>
                <h2>Vui lòng đăng nhập để xem sản phẩm yêu thích</h2>
            </div>
        );
    }

    return (
        <div style={{ padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h1>Sản phẩm yêu thích</h1>
                <div style={{ color: "#666" }}>
                    {favorites.length} sản phẩm
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: "center", padding: 40 }}>
                    <div>Đang tải...</div>
                </div>
            ) : favorites.length === 0 ? (
                <div style={{ textAlign: "center", padding: 40, color: "#666" }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>❤️</div>
                    <h3>Chưa có sản phẩm yêu thích nào</h3>
                    <p>Hãy thêm sản phẩm vào danh sách yêu thích để dễ dàng tìm lại sau này!</p>
                </div>
            ) : (
                <>
                    <div style={{ 
                        display: "grid", 
                        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
                        gap: 16 
                    }}>
                        {favorites.map(favorite => (
                            <div key={favorite.id} style={{ position: "relative" }}>
                                <ProductCard p={favorite.product} />
                                <button
                                    onClick={() => handleRemoveFavorite(favorite.product.id)}
                                    style={{
                                        position: "absolute",
                                        top: 8,
                                        right: 8,
                                        background: "#ff4757",
                                        color: "white",
                                        border: "none",
                                        borderRadius: "50%",
                                        width: 24,
                                        height: 24,
                                        cursor: "pointer",
                                        fontSize: 12
                                    }}
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div style={{ 
                            display: "flex", 
                            justifyContent: "center", 
                            gap: 8, 
                            marginTop: 24 
                        }}>
                            <button
                                onClick={() => setPage(page - 1)}
                                disabled={page === 1}
                                style={{
                                    padding: "8px 16px",
                                    border: "1px solid #ddd",
                                    background: page === 1 ? "#f5f5f5" : "white",
                                    cursor: page === 1 ? "not-allowed" : "pointer",
                                    borderRadius: 4
                                }}
                            >
                                Trước
                            </button>
                            
                            <span style={{ 
                                padding: "8px 16px", 
                                border: "1px solid #ddd",
                                background: "#f8f9fa"
                            }}>
                                {page} / {totalPages}
                            </span>
                            
                            <button
                                onClick={() => setPage(page + 1)}
                                disabled={page === totalPages}
                                style={{
                                    padding: "8px 16px",
                                    border: "1px solid #ddd",
                                    background: page === totalPages ? "#f5f5f5" : "white",
                                    cursor: page === totalPages ? "not-allowed" : "pointer",
                                    borderRadius: 4
                                }}
                            >
                                Sau
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
