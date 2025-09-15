const { sequelize } = require("../models");

async function migrate() {
    try {
        console.log("Đang đồng bộ database...");
        
        // Sync tất cả models
        await sequelize.sync({ force: false });
        
        console.log("✅ Database đã được đồng bộ thành công!");
        console.log("📊 Các bảng đã được tạo:");
        console.log("   - users");
        console.log("   - products");
        console.log("   - favorites");
        console.log("   - view_history");
        console.log("   - orders");
        console.log("   - order_items");
        console.log("   - reviews");
        console.log("   - password_tokens");
        
        process.exit(0);
    } catch (error) {
        console.error("❌ Lỗi khi đồng bộ database:", error);
        process.exit(1);
    }
}

migrate();
