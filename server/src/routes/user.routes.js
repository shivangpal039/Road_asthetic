const express = require("express");

const {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
  updateProfile,
  changePassword,
} = require("../controllers/user.controllers");

const verifyJWT = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/authorizeRoles.js");

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

router.post("/register", registerUser);

router.post("/login", loginUser);

/*
|--------------------------------------------------------------------------
| Protected Routes
|--------------------------------------------------------------------------
*/

router.get("/profile", verifyJWT, getCurrentUser);

router.post("/logout", verifyJWT, logoutUser);

router.patch("/update-profile", verifyJWT, updateProfile);

router.patch("/change-password", verifyJWT, changePassword);

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

router.get(
  "/all-users",
  verifyJWT,
  authorizeRoles("admin"),
  async (req, res) => {
    res.send("Get all users");
  }
);

module.exports = router;