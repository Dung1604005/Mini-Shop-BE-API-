const express = require("express");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const routes = require("./routes");

function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "mini-shop-secret-key",
      resave: false,
      saveUninitialized: false,
      cookie: { maxAge: 30 * 60 * 1000 }
    })
  );

  app.use(routes);

  app.use((req, res) => {
    res.status(404).json({
      success: false,
      message: "Route khong ton tai"
    });
  });

  return app;
}

module.exports = createApp;
