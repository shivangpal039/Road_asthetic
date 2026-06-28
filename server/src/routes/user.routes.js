const express = require("express");
const { registerUser 
    ,loginUser,
} = require("../controllers/user.controllers.js");
const verifyJWT = require("../middleware/auth.middleware.js");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", verifyJWT, (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
});

module.exports = router;