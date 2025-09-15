import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { ViewHistoryAPI } from "../api";
import ProductCard from "../components/ProductCard";

export default function ViewHistory() {
    const { user } = useAuth();
    const [viewHistory, setViewHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        if (user) {
            loadViewHistory();
        }
    }, [user, page]);

    const loadViewHistory = async () => {
        try {
            setLoading(true);
            const response = await ViewHistoryAPI.list({ page, limit: 10 });
            setViewHistory(response.data.viewHistory);
            setTotalPages(response.data.totalPages);
        } catch (error) {
            console.error("Error loading view history:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveFromHistory = async (productId) => {
        try {
            await ViewHistoryAPI.remove(productId);
            // Reload view history
            loadViewHistory();
        } catch (error) {
            console.error("Error removing from view history:", error);
        }
    };

    const handleClearHistory = async () => {
        if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ lịch sử xem?")) {
            try {
                await ViewHistoryAPI.clear();
                setViewHistory([]);
                setTotalPages(1);
            } catch (error) {
                console.error("Error clearing view history:", error);
            }
        }
    };

    if (!user) {
        return (
            <div style={{ padding: 24, textAlign: "center" }}>
                <h2>Vui lòng đăng nhập để xem lịch sử xem sản phẩm</h2>
            </div>
        );
    }

    return (
        <div style={{ padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h1>Lịch sử xem sản phẩm</h1>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ color: "#666" }}>
                        {viewHistory.length} sản phẩm
                    </div>
                    {viewHistory.length > 0 && (
                        <button
                            onClick={handleClearHistory}
                            style={{
                                background: "#ff4757",
                                color: "white",
                                border: "none",
                                padding: "8px 16px",
                                borderRadius: 4,
                                cursor: "pointer"
                            }}
                        >
                            Xóa tất cả
                        </button>
                    )}
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: "center", padding: 40 }}>
                    <div>Đang tải...</div>
                </div>
            ) : viewHistory.length === 0 ? (
                <div style={{ textAlign: "center", padding: 40, color: "#666" }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>👁️</div>
                    <h3>Chưa có lịch sử xem nào</h3>
                    <p>Hãy xem một số sản phẩm để tạo lịch sử xem!</p>
                </div>
            ) : (
                <>
                    <div style={{ 
                        display: "grid", 
                        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
                        gap: 16 
                    }}>
                        {viewHistory.map(history => (
                            <div key={history.id} style={{ position: "relative" }}>
                                <ProductCard p={history.product} />
                                <div style={{
                                    position: "absolute",
                                    top: 8,
                                    left: 8,
                                    background: "rgba(0,0,0,0.7)",
                                    color: "white",
                                    padding: "2px 6px",
                                    borderRadius: 4,
                                    fontSize: 10
                                }}>
                                    {new Date(history.viewed_at).toLocaleDateString('vi-VN')}
                                </div>
                                <button
                                    onClick={() => handleRemoveFromHistory(history.product.id)}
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
