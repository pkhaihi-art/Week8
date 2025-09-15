import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { FavoriteAPI, ViewHistoryAPI, ProductAPI } from "../api";

export default function ProductDetail({ product, onClose }) {
    const { user } = useAuth();
    const [isFavorite, setIsFavorite] = useState(false);
    const [stats, setStats] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [similarProducts, setSimilarProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
    const [userReview, setUserReview] = useState(null);

    useEffect(() => {
        if (product && product.id) {
            loadProductData();
        }
    }, [product]);

    const loadProductData = async () => {
        try {
            // Kiểm tra yêu thích
            if (user) {
                const favoriteRes = await FavoriteAPI.check(product.id);
                setIsFavorite(favoriteRes.data.isFavorite);
            }

            // Lấy thống kê
            const statsRes = await ProductAPI.getStats(product.id);
            setStats(statsRes.data);

            // Lấy bình luận
            const reviewsRes = await ProductAPI.getReviews(product.id);
            setReviews(reviewsRes.data.reviews);

            // Lấy sản phẩm tương tự
            const similarRes = await ProductAPI.getSimilar(product.id);
            setSimilarProducts(similarRes.data.similarProducts);

            // Kiểm tra bình luận của user hiện tại
            if (user) {
                const userReviewExists = reviewsRes.data.reviews.find(r => r.user_id === user.id);
                setUserReview(userReviewExists);
            }
        } catch (error) {
            console.error("Error loading product data:", error);
        }
    };

    const handleToggleFavorite = async () => {
        if (!user) return;
        
        setLoading(true);
        try {
            if (isFavorite) {
                await FavoriteAPI.remove(product.id);
                setIsFavorite(false);
            } else {
                await FavoriteAPI.add(product.id);
                setIsFavorite(true);
            }
        } catch (error) {
            console.error("Error toggling favorite:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitReview = async (e) => {
        e.preventDefault();
        if (!user) return;

        try {
            if (userReview) {
                await ProductAPI.updateReview(product.id, reviewForm);
            } else {
                await ProductAPI.addReview(product.id, reviewForm);
            }
            
            // Reload reviews
            const reviewsRes = await ProductAPI.getReviews(product.id);
            setReviews(reviewsRes.data.reviews);
            
            // Reset form
            setReviewForm({ rating: 5, comment: "" });
            setUserReview(null);
        } catch (error) {
            console.error("Error submitting review:", error);
        }
    };

    const handleDeleteReview = async () => {
        if (!user || !userReview) return;

        try {
            await ProductAPI.deleteReview(product.id);
            
            // Reload reviews
            const reviewsRes = await ProductAPI.getReviews(product.id);
            setReviews(reviewsRes.data.reviews);
            setUserReview(null);
        } catch (error) {
            console.error("Error deleting review:", error);
        }
    };

    if (!product) return null;

    return (
        <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000
        }}>
            <div style={{
                background: "white",
                borderRadius: 12,
                padding: 24,
                maxWidth: 800,
                maxHeight: "90vh",
                overflow: "auto",
                position: "relative"
            }}>
                {/* Nút đóng */}
                <button
                    onClick={onClose}
                    style={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        background: "none",
                        border: "none",
                        fontSize: "24px",
                        cursor: "pointer"
                    }}
                >
                    ×
                </button>

                <div style={{ display: "flex", gap: 24 }}>
                    {/* Thông tin sản phẩm */}
                    <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                            <h2 style={{ margin: 0 }}>{product.title}</h2>
                            {user && (
                                <button
                                    onClick={handleToggleFavorite}
                                    disabled={loading}
                                    style={{
                                        background: "none",
                                        border: "none",
                                        fontSize: "24px",
                                        cursor: "pointer",
                                        color: isFavorite ? "#ff4757" : "#ccc"
                                    }}
                                >
                                    {isFavorite ? "❤️" : "🤍"}
                                </button>
                            )}
                        </div>

                        <p style={{ color: "#666", marginBottom: 16 }}>{product.description}</p>
                        
                        <div style={{ marginBottom: 16 }}>
                            <strong style={{ fontSize: "20px", color: "#e74c3c" }}>
                                {Number(product.price).toLocaleString()} ₫
                            </strong>
                        </div>

                        {/* Thống kê */}
                        {stats && (
                            <div style={{ 
                                display: "grid", 
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: 8,
                                marginBottom: 24,
                                padding: 12,
                                background: "#f8f9fa",
                                borderRadius: 8
                            }}>
                                <div>👥 {stats.totalBuyers} khách mua</div>
                                <div>⭐ {stats.averageRating}/5 ({stats.totalReviews} đánh giá)</div>
                                <div>👁️ {stats.totalViews} lượt xem</div>
                                <div>❤️ {stats.totalFavorites} yêu thích</div>
                            </div>
                        )}

                        {/* Form đánh giá */}
                        {user && (
                            <div style={{ marginBottom: 24 }}>
                                <h3>Đánh giá sản phẩm</h3>
                                {userReview ? (
                                    <div style={{ 
                                        padding: 12, 
                                        background: "#e8f5e8", 
                                        borderRadius: 8,
                                        marginBottom: 12
                                    }}>
                                        <div>Đánh giá của bạn: ⭐ {userReview.rating}/5</div>
                                        <div>{userReview.comment}</div>
                                        <button 
                                            onClick={handleDeleteReview}
                                            style={{ 
                                                marginTop: 8, 
                                                background: "#ff4757", 
                                                color: "white", 
                                                border: "none", 
                                                padding: "4px 8px", 
                                                borderRadius: 4,
                                                cursor: "pointer"
                                            }}
                                        >
                                            Xóa đánh giá
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmitReview} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                        <div>
                                            <label>Đánh giá: </label>
                                            <select 
                                                value={reviewForm.rating} 
                                                onChange={(e) => setReviewForm({...reviewForm, rating: parseInt(e.target.value)})}
                                            >
                                                <option value={1}>1 sao</option>
                                                <option value={2}>2 sao</option>
                                                <option value={3}>3 sao</option>
                                                <option value={4}>4 sao</option>
                                                <option value={5}>5 sao</option>
                                            </select>
                                        </div>
                                        <textarea
                                            value={reviewForm.comment}
                                            onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                                            placeholder="Nhận xét về sản phẩm..."
                                            rows={3}
                                            style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
                                        />
                                        <button 
                                            type="submit"
                                            style={{ 
                                                background: "#3498db", 
                                                color: "white", 
                                                border: "none", 
                                                padding: "8px 16px", 
                                                borderRadius: 4,
                                                cursor: "pointer"
                                            }}
                                        >
                                            Gửi đánh giá
                                        </button>
                                    </form>
                                )}
                            </div>
                        )}

                        {/* Danh sách bình luận */}
                        <div>
                            <h3>Đánh giá từ khách hàng</h3>
                            {reviews.length === 0 ? (
                                <p style={{ color: "#666" }}>Chưa có đánh giá nào</p>
                            ) : (
                                <div style={{ maxHeight: 200, overflow: "auto" }}>
                                    {reviews.map(review => (
                                        <div key={review.id} style={{ 
                                            padding: 12, 
                                            border: "1px solid #eee", 
                                            borderRadius: 8, 
                                            marginBottom: 8 
                                        }}>
                                            <div style={{ fontWeight: 600 }}>{review.user.name}</div>
                                            <div>⭐ {review.rating}/5</div>
                                            <div style={{ color: "#666" }}>{review.comment}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sản phẩm tương tự */}
                    {similarProducts.length > 0 && (
                        <div style={{ width: 250 }}>
                            <h3>Sản phẩm tương tự</h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                {similarProducts.map(similar => (
                                    <div key={similar.id} style={{ 
                                        padding: 8, 
                                        border: "1px solid #eee", 
                                        borderRadius: 8,
                                        cursor: "pointer"
                                    }}>
                                        <div style={{ fontWeight: 600, fontSize: 14 }}>{similar.title}</div>
                                        <div style={{ color: "#e74c3c", fontSize: 12 }}>
                                            {Number(similar.price).toLocaleString()} ₫
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
