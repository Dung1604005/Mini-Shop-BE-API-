const express = require("express");
const { requireLogin, requireAdmin } = require("../middlewares/auth");
const { getHome, setTheme, getLoginGuide } = require("../controllers/homeController");
const { login, profile, logout } = require("../controllers/authController");
const { getProducts } = require("../controllers/productController");
const { addToCart, getCart } = require("../controllers/cartController");
const { getAdminPage } = require("../controllers/adminController");

const router = express.Router();

router.get("/", getHome);
router.get("/set-theme/:theme", setTheme);
router.get("/login", getLoginGuide);
router.post("/login", login);
router.get("/profile", requireLogin, profile);
router.get("/logout", requireLogin, logout);
router.get("/products", getProducts);
router.post("/cart/add", requireLogin, addToCart);
router.get("/cart", requireLogin, getCart);
router.get("/admin", requireLogin, requireAdmin, getAdminPage);

module.exports = router;
