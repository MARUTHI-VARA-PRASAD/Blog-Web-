//const express = require("express");
//const router = express.Router();
//const authController = require("../controllers/auth");

//router.post("/login", authController.login);

//router.post("/register", authController.register);

//router.get("/logout", authController.logout);

//module.exports = router;
const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth");
require("dotenv").config(); // load env variables

// User login, register, logout
router.post("/login", authController.login);
router.post("/register", authController.register);
router.get("/logout", authController.logout);

// Admin login route
router.post("/admin", (req, res) => {
  const { username, password, keyword } = req.body;

  // Compare with environment variables
  if (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD &&
    keyword === process.env.ADMIN_KEYWORD
  ) {
    // Admin logged in successfully
    // You can set a session, cookie, or JWT here if needed
    res.send("Admin login successful!");
  } else {
    // Invalid credentials
    res.send("Invalid admin credentials!");
  }
});

module.exports = router;
