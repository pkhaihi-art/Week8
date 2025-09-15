import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function Cart() {
    const { cart, loading, updateCartItem, removeFromCart, clearCart } = useCart();
    const [updatingItems, setUpdatingItems] = useState(new Set());

    const handleUpdateQuantity = async (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        
        setUpdatingItems(prev => new Set(prev).add(itemId));
        try {
            await updateCartItem(itemId, newQuantity);
        } finally {
            setUpdatingItems(prev => {
                const newSet = new Set(prev);
                newSet.delete(itemId);
                return newSet;
            });
        }
    };

    const handleRemoveItem = async (itemId) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này khỏi giỏ hàng?")) {
            setUpdatingItems(prev => new Set(prev).add(itemId));
            try {
                await removeFromCart(itemId);
            } finally {
                setUpdatingItems(prev => {
                    const newSet = new Set(prev);
                    newSet.delete(itemId);
                    return newSet;
                });
            }
        }
    };

    const handleClearCart = async () => {
        if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng?")) {
            await clearCart();
        }
    };

    return (
        <div style={{ padding: 24, maxWidth: 1000, margin: "0 auto" }}>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 24
            }}>
                <h1>Giỏ hàng của tôi</h1>
                {cart && cart.items.length > 0 && (
                    <button
                        onClick={handleClearCart}
                        style={{
                            background: "#ff4757",
                            color: "white",
                            border: "none",
                            padding: "8px 16px",
                            borderRadius: 6,
                            cursor: "pointer"
                        }}
                    >
                        Xóa toàn bộ
                    </button>
                )}
            </div>

            {loading ? (
                <div style={{ textAlign: "center", padding: 40 }}>
                    <div>Đang tải...</div>
                </div>
            ) : !cart || cart.items.length === 0 ? (
                <div style={{ textAlign: "center", padding: 40, color: "#666" }}>
                    <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
                    <h2>Giỏ hàng trống</h2>
                    <p>Hãy thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm!</p>
                </div>
            ) : (
                <div style={{ display: "flex", gap: 24 }}>
                    {/* Cart Items */}
                    <div style={{ flex: 2 }}>
                        <div style={{
                            background: "white",
                            borderRadius: 12,
                            padding: 20,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                        }}>
                            <h3 style={{ marginBottom: 20 }}>Sản phẩm trong giỏ hàng</h3>
                            
                            {cart.items.map(item => (
                                <div key={item.id} style={{
                                    display: "flex",
                                    alignItems: "center",
                                    padding: "16px 0",
                                    borderBottom: "1px solid #f0f0f0"
                                }}>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 16 }}>
                                            {item.product.title}
                                        </div>
                                        <div style={{ color: "#666", fontSize: 14, marginBottom: 4 }}>
                                            {item.product.description}
                                        </div>
                                        <div style={{ color: "#e74c3c", fontSize: 16, fontWeight: 600 }}>
                                            {Number(item.product.price).toLocaleString()} ₫
                                        </div>
                                        <div style={{ color: "#666", fontSize: 12 }}>
                                            Tồn kho: {item.product.stock} sản phẩm
                                        </div>
                                    </div>

                                    <div style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 12,
                                        margin: "0 20px"
                                    }}>
                                        <button
                                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                            disabled={updatingItems.has(item.id) || item.quantity <= 1}
                                            style={{
                                                background: "#f5f5f5",
                                                border: "1px solid #ddd",
                                                borderRadius: 6,
                                                width: 36,
                                                height: 36,
                                                cursor: "pointer",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: 18,
                                                fontWeight: 600
                                            }}
                                        >
                                            -
                                        </button>
                                        
                                        <span style={{
                                            minWidth: 50,
                                            textAlign: "center",
                                            fontWeight: 600,
                                            fontSize: 16
                                        }}>
                                            {item.quantity}
                                        </span>
                                        
                                        <button
                                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                            disabled={updatingItems.has(item.id) || item.quantity >= item.product.stock}
                                            style={{
                                                background: "#f5f5f5",
                                                border: "1px solid #ddd",
                                                borderRadius: 6,
                                                width: 36,
                                                height: 36,
                                                cursor: "pointer",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: 18,
                                                fontWeight: 600
                                            }}
                                        >
                                            +
                                        </button>
                                    </div>

                                    <div style={{
                                        minWidth: 150,
                                        textAlign: "right",
                                        marginRight: 20
                                    }}>
                                        <div style={{
                                            fontWeight: 700,
                                            color: "#e74c3c",
                                            fontSize: 18
                                        }}>
                                            {(Number(item.product.price) * item.quantity).toLocaleString()} ₫
                                        </div>
                                        <div style={{ color: "#666", fontSize: 12 }}>
                                            {item.quantity} × {Number(item.product.price).toLocaleString()} ₫
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleRemoveItem(item.id)}
                                        disabled={updatingItems.has(item.id)}
                                        style={{
                                            background: "#ff4757",
                                            color: "white",
                                            border: "none",
                                            borderRadius: 6,
                                            width: 36,
                                            height: 36,
                                            cursor: "pointer",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: 18
                                        }}
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div style={{ flex: 1 }}>
                        <div style={{
                            background: "white",
                            borderRadius: 12,
                            padding: 20,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                            position: "sticky",
                            top: 20
                        }}>
                            <h3 style={{ marginBottom: 20 }}>Tóm tắt đơn hàng</h3>
                            
                            <div style={{ marginBottom: 16 }}>
                                <div style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginBottom: 8
                                }}>
                                    <span>Tạm tính:</span>
                                    <span>{Number(cart.totalAmount).toLocaleString()} ₫</span>
                                </div>
                                <div style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginBottom: 8
                                }}>
                                    <span>Phí vận chuyển:</span>
                                    <span style={{ color: "#27ae60" }}>Miễn phí</span>
                                </div>
                                <div style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginBottom: 16,
                                    paddingTop: 16,
                                    borderTop: "1px solid #eee"
                                }}>
                                    <span style={{ fontWeight: 600, fontSize: 16 }}>Tổng cộng:</span>
                                    <span style={{ 
                                        fontWeight: 700, 
                                        fontSize: 18, 
                                        color: "#e74c3c" 
                                    }}>
                                        {Number(cart.totalAmount).toLocaleString()} ₫
                                    </span>
                                </div>
                            </div>

                            <div style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 12
                            }}>
                                <button
                                    onClick={() => {
                                        alert("Chức năng thanh toán sẽ được thêm sau!");
                                    }}
                                    style={{
                                        background: "#27ae60",
                                        color: "white",
                                        border: "none",
                                        padding: "16px",
                                        borderRadius: 8,
                                        cursor: "pointer",
                                        fontSize: 16,
                                        fontWeight: 600
                                    }}
                                >
                                    Thanh toán ngay
                                </button>
                                
                                <button
                                    onClick={() => window.history.back()}
                                    style={{
                                        background: "#f5f5f5",
                                        color: "#666",
                                        border: "1px solid #ddd",
                                        padding: "12px",
                                        borderRadius: 8,
                                        cursor: "pointer",
                                        fontSize: 14
                                    }}
                                >
                                    Tiếp tục mua sắm
                                </button>
                            </div>

                            <div style={{
                                marginTop: 20,
                                padding: 12,
                                background: "#f8f9fa",
                                borderRadius: 6,
                                fontSize: 12,
                                color: "#666"
                            }}>
                                <div>📦 Miễn phí vận chuyển cho đơn hàng từ 500.000 ₫</div>
                                <div>🔒 Thanh toán an toàn và bảo mật</div>
                                <div>↩️ Đổi trả trong 30 ngày</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
