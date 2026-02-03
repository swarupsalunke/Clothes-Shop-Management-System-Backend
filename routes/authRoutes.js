const express = require("express");
const {
  registerAdmin,
  loginUser,
  registerCashier,
} = require("../controllers/authController");

const router = express.Router();

router.post("/register-admin", registerAdmin);
router.post("/login", loginUser);


router.post("/register-cashier", registerCashier);

module.exports = router;
