const express = require("express");
const { registerUser, loginUser } = require("../controllers/userController");

const router = express.Router();

router.post("/api/auth/register", registerUser);
router.post("/api/auth/login", loginUser);

module.exports = router;
