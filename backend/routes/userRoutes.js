const express = require("express");
const router = express.Router();

const {
    getusers,
    getuserbyId
} = require("../controller/userController");

const authMiddleware = require("../middleware/authmiddleware");

router.get("/getusers", authMiddleware, getusers);
router.get("/getuserbyid/:id", authMiddleware, getuserbyId);

module.exports = router;

