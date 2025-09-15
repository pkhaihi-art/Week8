const jwt = require("jsonwebtoken");

/**
 * Middleware xác thực JWT
 * - Kiểm tra token trong header Authorization
 * - Giải mã token và gán userId vào req
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ msg: "Thiếu token" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "Token không hợp lệ" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id; // gán userId vào request
    next();
  } catch (e) {
    return res.status(403).json({ msg: "Token hết hạn hoặc không hợp lệ" });
  }
}

/**
 * Middleware kiểm tra quyền admin
 * - Giả sử token có chứa `role`
 */
function adminMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ msg: "Thiếu token" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "Token không hợp lệ" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin") {
      return res.status(403).json({ msg: "Bạn không có quyền truy cập" });
    }
    req.userId = decoded.id;
    req.role = decoded.role;
    next();
  } catch (e) {
    return res.status(403).json({ msg: "Token hết hạn hoặc không hợp lệ" });
  }
}

module.exports = { authMiddleware, adminMiddleware };
