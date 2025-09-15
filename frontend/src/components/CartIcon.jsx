import { useCart } from "../context/CartContext";
import { useState } from "react";
import CartModal from "./CartModal";

export default function CartIcon() {
    const { itemCount } = useCart();
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <button
                onClick={() => setShowModal(true)}
                style={{
                    position: "relative",
                    background: "none",
                    border: "none",
                    fontSize: "24px",
                    cursor: "pointer",
                    padding: "8px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                }}
            >
                🛒
                {itemCount > 0 && (
                    <span
                        style={{
                            position: "absolute",
                            top: 0,
                            right: 0,
                            background: "#ff4757",
                            color: "white",
                            borderRadius: "50%",
                            width: "20px",
                            height: "20px",
                            fontSize: "12px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: "bold"
                        }}
                    >
                        {itemCount > 99 ? "99+" : itemCount}
                    </span>
                )}
            </button>

            {showModal && (
                <CartModal onClose={() => setShowModal(false)} />
            )}
        </>
    );
}
