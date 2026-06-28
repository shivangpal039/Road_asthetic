const express = require("express");
const router = express.Router();

const verifyJWT = require("../middleware/auth.middleware");
const upload = require("../middleware/multer.middleware");

const {
  reportIssue,
  getAllIssues,
  getIssueById,
  verifyIssue,
  upvoteIssue,
} = require("../controllers/issue.controller");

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

router.get("/", getAllIssues);

router.get("/:id", getIssueById);

module.exports = router;