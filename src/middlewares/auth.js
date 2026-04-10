function requireLogin(req, res, next) {
  if (!req.session.username) {
    return res.status(401).json({
      success: false,
      message: "Ban chua dang nhap. Vui long dang nhap tai /login"
    });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (req.session.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Ban khong co quyen truy cap trang quan tri"
    });
  }
  next();
}

module.exports = {
  requireLogin,
  requireAdmin
};
