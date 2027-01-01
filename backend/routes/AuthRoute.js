const express = require("express");

const { Signup, Login,Logout } = require("../controllers/AuthController");
const { verifyUser } = require("../middlewares/AuthMiddleware");

const router = express.Router();

router.post("/signup", Signup);
router.post("/login", Login);
router.post("/logout", Logout);

router.get("/verify", verifyUser, (req, res) => {
    res.json({
        success: true,
        username: req.user.username,
        email: req.user.email
    });
});

module.exports = router;