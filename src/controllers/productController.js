const products = require("../data/products");

function getProducts(req, res) {
  res.json({
    success: true,
    total: products.length,
    products
  });
}

module.exports = {
  getProducts,
  products
};
