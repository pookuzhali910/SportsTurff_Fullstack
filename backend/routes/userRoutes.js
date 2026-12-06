
const express = require("express");
const router = express.Router();

const { registerUser, loginUser, getusers } = require("../controller/userController");

const authMiddleware = require("../middleware/authmiddleware");
const roleMiddleware = require("../middleware/rolemiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get(
    "/getusers",
    authMiddleware,
    roleMiddleware("owner"),
    getusers
);

module.exports = router;

