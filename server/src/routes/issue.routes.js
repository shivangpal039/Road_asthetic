const express = require("express");

const router = express.Router();

const verifyJWT = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/authorizeRoles");
const upload = require("../middleware/multer.middleware");

const {
  reportIssue,
  getAllIssues,
  getIssueById,
  verifyIssue,
  upvoteIssue,
  updateIssueStatus,
  deleteIssue,
} = require("../controllers/issue.controller");

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

router.get("/", getAllIssues);

router.get("/:id", getIssueById);

/*
|--------------------------------------------------------------------------
| Protected Citizen Routes
|--------------------------------------------------------------------------
*/

router.post(
  "/",
  verifyJWT,
  upload.single("image"),
  reportIssue
);

router.patch(
  "/:id/verify",
  verifyJWT,
  verifyIssue
);

router.patch(
  "/:id/upvote",
  verifyJWT,
  upvoteIssue
);

/*
|--------------------------------------------------------------------------
| Officer/Admin Routes
|--------------------------------------------------------------------------
*/

router.patch(
  "/:id/status",
  verifyJWT,
  authorizeRoles("officer", "admin"),
  updateIssueStatus
);

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

router.delete(
  "/:id",
  verifyJWT,
  authorizeRoles("admin"),
  deleteIssue
);

module.exports = router;