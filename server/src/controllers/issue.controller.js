const Issue = require("../models/issue.model");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

const { uploadOnCloudinary } = require("../services/cloudinary.service");
const { analyzeIssue } = require("../services/gemini.service");

/*
|--------------------------------------------------------------------------
| Report New Issue
|--------------------------------------------------------------------------
*/

const reportIssue = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    category,
    latitude,
    longitude,
    address,
  } = req.body;

  if (!title || !description) {
    throw new ApiError(400, "Title and Description are required");
  }

  let imageUrl = "";

  if (req.file) {
    const uploaded = await uploadOnCloudinary(req.file.path);

    if (uploaded) {
      imageUrl = uploaded.secure_url;
    }
  }

  let aiResult = {
    category: category || "Other",
    severity: "Low",
    department: "Municipal Office",
    summary: "",
  };

  try {
    aiResult = await analyzeIssue(title, description);
  } catch (error) {
    console.log("Gemini Error:", error.message);
  }

  const issue = await Issue.create({
    title,
    description,

    category: aiResult.category || category || "Other",

    reportedBy: req.user._id,

    images: imageUrl ? [imageUrl] : [],

    location: {
      latitude,
      longitude,
      address,
    },

    aiCategory: aiResult.category,
    aiSeverity: aiResult.severity,
    department: aiResult.department,
    summary: aiResult.summary,
  });

  if (global.io) {
    global.io.emit("issueReported", issue);
  }

  return res.status(201).json(
    new ApiResponse(
      201,
      issue,
      "Issue reported successfully"
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get All Issues
|--------------------------------------------------------------------------
*/

const getAllIssues = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  const totalIssues = await Issue.countDocuments();

  const issues = await Issue.find()
    .populate("reportedBy", "username fullName avatar")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        totalIssues,
        currentPage: page,
        totalPages: Math.ceil(totalIssues / limit),
        issues,
      },
      "Issues fetched successfully"
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get Single Issue
|--------------------------------------------------------------------------
*/

const getIssueById = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id)
    .populate("reportedBy", "username fullName avatar")
    .populate("verifiedBy", "username fullName");

  if (!issue) {
    throw new ApiError(404, "Issue not found");
  }

  return res.status(
    200
  ).json(new ApiResponse(200, issue, "Issue fetched successfully"));
});

/*
|--------------------------------------------------------------------------
| Verify Issue
|--------------------------------------------------------------------------
*/

const verifyIssue = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id);

  if (!issue) {
    throw new ApiError(404, "Issue not found");
  }

  const alreadyVerified = issue.verifiedUsers.some(
    (userId) => userId.toString() === req.user._id.toString()
  );

  if (alreadyVerified) {
    throw new ApiError(400, "You already verified this issue");
  }

  issue.verifiedUsers.push(req.user._id);

  issue.verificationCount = issue.verifiedUsers.length;

  if (issue.verificationCount >= 5) {
    issue.status = "Verified";
    issue.verifiedBy = req.user._id;
  }

  await issue.save();

  if (global.io) {
    global.io.emit("issueVerified", issue);
  }

  return res.status(
    200
  ).json(new ApiResponse(200, issue, "Issue verified successfully"));
});

/*
|--------------------------------------------------------------------------
| Upvote Issue
|--------------------------------------------------------------------------
*/

const upvoteIssue = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id);

  if (!issue) {
    throw new ApiError(404, "Issue not found");
  }

  const alreadyUpvoted = issue.upvotes.some(
    (userId) => userId.toString() === req.user._id.toString()
  );

  if (alreadyUpvoted) {
    throw new ApiError(400, "Already upvoted");
  }

  issue.upvotes.push(req.user._id);

  await issue.save();

  if (global.io) {
    global.io.emit("issueUpvoted", issue);
  }

  return res
    .status(200)
    .json(new ApiResponse(200, issue, "Issue upvoted successfully"));
});

/*
|--------------------------------------------------------------------------
| Update Issue Status
|--------------------------------------------------------------------------
*/

const updateIssueStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const allowedStatus = [
    "Reported",
    "Verified",
    "In Progress",
    "Resolved",
    "Rejected",
  ];

  if (!allowedStatus.includes(status)) {
    throw new ApiError(400, "Invalid status");
  }

  const issue = await Issue.findById(req.params.id);

  if (!issue) {
    throw new ApiError(404, "Issue not found");
  }

  issue.status = status;

  if (status === "Resolved") {
    issue.resolvedAt = new Date();
  }

  await issue.save();

  if (global.io) {
    global.io.emit("statusUpdated", issue);
  }

  return res.status(
    200
  ).json(new ApiResponse(200, issue, "Status updated successfully"));
});

/*
|--------------------------------------------------------------------------
| Delete Issue
|--------------------------------------------------------------------------
*/

const deleteIssue = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id);

  if (!issue) {
    throw new ApiError(404, "Issue not found");
  }

  if (
    issue.reportedBy.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    throw new ApiError(
      403,
      "You are not authorized to delete this issue"
    );
  }

  await Issue.findByIdAndDelete(req.params.id);

  if (global.io) {
    global.io.emit("issueDeleted", req.params.id);
  }

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Issue deleted successfully"));
});

/*
|--------------------------------------------------------------------------
| Exports
|--------------------------------------------------------------------------
*/

module.exports = {
  reportIssue,
  getAllIssues,
  getIssueById,
  verifyIssue,
  upvoteIssue,
  updateIssueStatus,
  deleteIssue,
};