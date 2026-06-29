const express = require("express");


const router = express.Router();

const verifyJWT = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/authorizeRoles");

const {
  getDashboard,
} = require("../controllers/dashboard.controller");

/*
|--------------------------------------------------------------------------
| Dashboard
|--------------------------------------------------------------------------
*/

router.get(
  "/",
  verifyJWT,
  authorizeRoles("officer", "admin"),
  getDashboard
);

module.exports = router;