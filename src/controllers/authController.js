function login(req, res) {
  const username = String(req.body.username || "").trim();

  if (!username) {
    return res.status(400).json({
      success: false,
      message: "Username la bat buoc"
    });
  }

  req.session.username = username;
  req.session.role = username.toLowerCase() === "admin" ? "admin" : "user";
  req.session.loginTime = new Date().toISOString();
  req.session.profileViewCount = 0;
  req.session.cart = [];

  res.json({
    success: true,
    message: `Dang nhap thanh cong voi username ${username}`,
    loginTime: req.session.loginTime,
    role: req.session.role
  });
}

function profile(req, res) {
  req.session.profileViewCount += 1;

  res.json({
    success: true,
    username: req.session.username,
    loginTime: req.session.loginTime,
    profileViewCount: req.session.profileViewCount
  });
}

function logout(req, res) {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        success: false,
        message: "Khong the dang xuat, vui long thu lai"
      });
    }

    res.clearCookie("connect.sid");
    return res.json({
      success: true,
      message: "Dang xuat thanh cong"
    });
  });
}

module.exports = {
  login,
  profile,
  logout
};
