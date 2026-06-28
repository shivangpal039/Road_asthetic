const express = require("express");

const router = express.Router();

const verifyJWT = require("../middleware/auth.middleware");

const {
    getDashboard
} = require("../controllers/dashboard.controller");

router.get("/", verifyJWT, getDashboard);

module.exports = router;