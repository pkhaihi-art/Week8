export default function SearchBar({ value, onChange, placeholder = "Tìm sản phẩm..." }) {
    return (
        <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="search"
            style={{
                width: "100%", padding: 10, borderRadius: 8,
                border: "1px solid #ddd", marginBottom: 12
            }}
        />
    );
}
