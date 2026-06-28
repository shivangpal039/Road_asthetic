const Issue = require("../models/issue.model");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");
const { uploadOnCloudinary } = require("../services/cloudinary.service");
const { analyzeIssue } = require("../services/gemini.service");
const aiResult = await analyzeIssue(title, description);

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

  imageUrl = uploaded.secure_url;
}

  const issue = await Issue.create({
  title,
  description,
  category,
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
global.io.emit("issueReported", issue);
global.io.emit("issueVerified", issue);
global.io.emit("issueVerified", issue);

    let aiResult = {
  category: "Other",
  severity: "Low",
  department: "Municipal Office",
  summary: "",
};

try {
  aiResult = await analyzeIssue(title, description);
} catch (error) {
  console.error("Gemini analysis failed:", error.message);
}

  return res.status(201).json(
    new ApiResponse(201, issue, "Issue reported successfully")
  );
});

const getAllIssues = asyncHandler(async (req, res) => {
  const issues = await Issue.find()
    .populate("reportedBy", "username email")
    .sort({ createdAt: -1 });

  return res.status(200).json(
    new ApiResponse(200, issues, "Issues fetched successfully")
  );
});

const getIssueById = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id)
    .populate("reportedBy", "username email")
    .populate("verifiedBy", "username email");

  if (!issue) {
    throw new ApiError(404, "Issue not found");
  }

  return res.status(200).json(
    new ApiResponse(200, issue, "Issue fetched successfully")
  );
});

const verifyIssue = asyncHandler(async (req, res) => {

    const issue = await Issue.findById(req.params.id);

    if(!issue){
        throw new ApiError(404,"Issue not found");
    }

    if(issue.verifiedUsers.includes(req.user._id)){
        throw new ApiError(400,"Already verified");
    }

    issue.verifiedUsers.push(req.user._id);

    issue.verificationCount = issue.verifiedUsers.length;

    if(issue.verificationCount >= 5){
        issue.status = "Verified";
    }

    await issue.save();

    return res.status(200).json(
        new ApiResponse(
            200,
            issue,
            "Issue verified successfully"
        )
    );

});

const upvoteIssue = asyncHandler(async(req,res)=>{

    const issue = await Issue.findById(req.params.id);

    if(!issue){
        throw new ApiError(404,"Issue not found");
    }

    if(issue.upvotes.includes(req.user._id)){
        throw new ApiError(400,"Already upvoted");
    }

    issue.upvotes.push(req.user._id);

    await issue.save();

    return res.status(200).json(
        new ApiResponse(
            200,
            issue,
            "Issue Upvoted Successfully"
        )
    );

});

module.exports = {
    reportIssue,
    getAllIssues,
    getIssueById,
    verifyIssue,
    upvoteIssue
};