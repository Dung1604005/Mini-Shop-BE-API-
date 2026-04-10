const { products } = require("./productController");

function addToCart(req, res) {
  const productId = Number(req.body.productId);
  const quantity = Number(req.body.quantity || 1);

  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({
      success: false,
      message: "productId khong hop le"
    });
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    return res.status(400).json({
      success: false,
      message: "quantity khong hop le"
    });
  }

  const product = products.find((item) => item.id === productId);
  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Khong tim thay san pham"
    });
  }

  const existing = req.session.cart.find((item) => item.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    req.session.cart.push({
      productId,
      quantity,
      productName: product.name,
      unitPrice: product.price
    });
  }

  res.json({
    success: true,
    message: "Them vao gio hang thanh cong",
    cart: req.session.cart
  });
}

function getCart(req, res) {
  const cart = req.session.cart || [];
  const totalAmount = cart.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

  res.json({
    success: true,
    items: cart,
    totalAmount
  });
}

module.exports = {
  addToCart,
  getCart
};
