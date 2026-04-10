function getTheme(req) {
  const theme = req.cookies.theme;
  if (theme === "light" || theme === "dark") {
    return theme;
  }
  return "light";
}

function getHome(req, res) {
  const theme = getTheme(req);
  const username = req.session.username;

  res.json({
    success: true,
    title: "Mini Profile App",
    message: username ? `Xin chao, ${username}` : "Ban chua dang nhap",
    theme,
    suggestion: {
      login: "POST /login",
      setTheme: "GET /set-theme/:theme",
      products: "GET /products"
    }
  });
}

function setTheme(req, res) {
  const { theme } = req.params;

  if (theme !== "light" && theme !== "dark") {
    return res.status(400).json({
      success: false,
      message: "Theme khong hop le. Chi chap nhan light hoac dark"
    });
  }

  res.cookie("theme", theme, {
    maxAge: 10 * 60 * 1000,
    httpOnly: false,
    sameSite: "lax"
  });

  res.json({
    success: true,
    message: `Da luu theme ${theme} trong 10 phut`
  });
}

function getLoginGuide(req, res) {
  res.json({
    success: true,
    message: "Gui POST /login voi username de dang nhap",
    bodyFormat: {
      username: "string"
    }
  });
}

module.exports = {
  getHome,
  setTheme,
  getLoginGuide
};
