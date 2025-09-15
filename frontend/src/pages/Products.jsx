import { useEffect, useState } from "react";
import { ProductAPI } from "../api";
import ProductCard from "../components/ProductCard";
import ProductDetail from "../components/ProductDetail";

export default function Products() {
    const [products, setProducts] = useState([]);
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [loading, setLoading] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        const delay = setTimeout(() => {
            fetchProducts();
        }, 300);
        return () => clearTimeout(delay);
    }, [query, category, minPrice, maxPrice]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const res = await ProductAPI.list({
                q: query || undefined,
                category: category || undefined,
                minPrice: minPrice || undefined,
                maxPrice: maxPrice || undefined,
            });
            setProducts(res.data);
        } catch (err) {
            console.error("Lỗi tải sản phẩm:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: 1000, margin: "20px auto", padding: 20 }}>
            <h2>Tìm kiếm & Lọc sản phẩm</h2>

            <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                <input
                    type="text"
                    placeholder="Tìm sản phẩm..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={{ flex: 1, padding: 8 }}
                />
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Tất cả danh mục</option>
                    <option value="1">Điện thoại</option>
                    <option value="2">Laptop</option>
                    <option value="3">Phụ kiện</option>
                </select>
                <input
                    type="number"
                    placeholder="Giá từ"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    style={{ width: 100 }}
                />
                <input
                    type="number"
                    placeholder="Đến"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    style={{ width: 100 }}
                />
            </div>

            {loading && <p>Đang tải...</p>}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                    gap: 16
                }}
            >
                {products.length > 0 ? (
                    products.map((p) => (
                        <ProductCard 
                            key={p.id} 
                            p={p} 
                            onViewDetails={setSelectedProduct}
                        />
                    ))
                ) : (
                    !loading && <p style={{ gridColumn: "1/-1" }}>Không có sản phẩm phù hợp.</p>
                )}
            </div>

            {/* Product Detail Modal */}
            {selectedProduct && (
                <ProductDetail 
                    product={selectedProduct} 
                    onClose={() => setSelectedProduct(null)} 
                />
            )}
        </div>
    );
}
