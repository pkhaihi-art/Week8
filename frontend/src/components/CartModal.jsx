import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function CartModal({ onClose }) {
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
    };

    const handleClearCart = async () => {
        if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng?")) {
            await clearCart();
        }
    };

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
                maxWidth: 600,
                maxHeight: "90vh",
                overflow: "auto",
                position: "relative",
                width: "90%"
            }}>
                {/* Header */}
                <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 20,
                    borderBottom: "1px solid #eee",
                    paddingBottom: 16
                }}>
                    <h2 style={{ margin: 0 }}>Giỏ hàng</h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: "none",
                            border: "none",
                            fontSize: "24px",
                            cursor: "pointer",
                            padding: "4px"
                        }}
                    >
                        ×
                    </button>
                </div>

                {loading ? (
                    <div style={{ textAlign: "center", padding: 40 }}>
                        <div>Đang tải...</div>
                    </div>
                ) : !cart || cart.items.length === 0 ? (
                    <div style={{ textAlign: "center", padding: 40, color: "#666" }}>
                        <div style={{ fontSize: 48, marginBottom: 16 }}>🛒</div>
                        <h3>Giỏ hàng trống</h3>
                        <p>Hãy thêm sản phẩm vào giỏ hàng!</p>
                    </div>
                ) : (
                    <>
                        {/* Cart Items */}
                        <div style={{ marginBottom: 20 }}>
                            {cart.items.map(item => (
                                <div key={item.id} style={{
                                    display: "flex",
                                    alignItems: "center",
                                    padding: "12px 0",
                                    borderBottom: "1px solid #f0f0f0"
                                }}>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600, marginBottom: 4 }}>
                                            {item.product.title}
                                        </div>
                                        <div style={{ color: "#666", fontSize: 14 }}>
                                            {Number(item.product.price).toLocaleString()} ₫
                                        </div>
                                    </div>

                                    <div style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 8,
                                        margin: "0 16px"
                                    }}>
                                        <button
                                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                            disabled={updatingItems.has(item.id) || item.quantity <= 1}
                                            style={{
                                                background: "#f5f5f5",
                                                border: "1px solid #ddd",
                                                borderRadius: 4,
                                                width: 32,
                                                height: 32,
                                                cursor: "pointer",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center"
                                            }}
                                        >
                                            -
                                        </button>
                                        
                                        <span style={{
                                            minWidth: 40,
                                            textAlign: "center",
                                            fontWeight: 600
                                        }}>
                                            {item.quantity}
                                        </span>
                                        
                                        <button
                                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                            disabled={updatingItems.has(item.id) || item.quantity >= item.product.stock}
                                            style={{
                                                background: "#f5f5f5",
                                                border: "1px solid #ddd",
                                                borderRadius: 4,
                                                width: 32,
                                                height: 32,
                                                cursor: "pointer",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center"
                                            }}
                                        >
                                            +
                                        </button>
                                    </div>

                                    <div style={{
                                        minWidth: 120,
                                        textAlign: "right",
                                        fontWeight: 600,
                                        color: "#e74c3c"
                                    }}>
                                        {(Number(item.product.price) * item.quantity).toLocaleString()} ₫
                                    </div>

                                    <button
                                        onClick={() => handleRemoveItem(item.id)}
                                        disabled={updatingItems.has(item.id)}
                                        style={{
                                            background: "#ff4757",
                                            color: "white",
                                            border: "none",
                                            borderRadius: 4,
                                            width: 32,
                                            height: 32,
                                            cursor: "pointer",
                                            marginLeft: 8,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center"
                                        }}
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Cart Summary */}
                        <div style={{
                            borderTop: "2px solid #eee",
                            paddingTop: 16,
                            marginBottom: 20
                        }}>
                            <div style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: 16
                            }}>
                                <span style={{ fontSize: 18, fontWeight: 600 }}>
                                    Tổng cộng ({cart.itemCount} sản phẩm):
                                </span>
                                <span style={{
                                    fontSize: 20,
                                    fontWeight: 700,
                                    color: "#e74c3c"
                                }}>
                                    {Number(cart.totalAmount).toLocaleString()} ₫
                                </span>
                            </div>

                            <div style={{
                                display: "flex",
                                gap: 12
                            }}>
                                <button
                                    onClick={handleClearCart}
                                    style={{
                                        flex: 1,
                                        background: "#f5f5f5",
                                        color: "#666",
                                        border: "1px solid #ddd",
                                        padding: "12px",
                                        borderRadius: 6,
                                        cursor: "pointer",
                                        fontSize: 14
                                    }}
                                >
                                    Xóa giỏ hàng
                                </button>
                                
                                <button
                                    onClick={() => {
                                        // TODO: Implement checkout
                                        alert("Chức năng thanh toán sẽ được thêm sau!");
                                    }}
                                    style={{
                                        flex: 2,
                                        background: "#27ae60",
                                        color: "white",
                                        border: "none",
                                        padding: "12px",
                                        borderRadius: 6,
                                        cursor: "pointer",
                                        fontSize: 16,
                                        fontWeight: 600
                                    }}
                                >
                                    Thanh toán
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
