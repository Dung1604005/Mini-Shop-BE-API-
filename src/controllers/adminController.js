const { products } = require("./productController");

function getAdminPage(req, res) {
  res.json({
    success: true,
    message: "Chao mung ban den trang quan tri Mini Shop",
    statistics: {
      totalProducts: products.length,
      loggedInAs: req.session.username
    }
  });
}

module.exports = {
  getAdminPage
};
