const Issue = require("../models/issue.model");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");

/*
|--------------------------------------------------------------------------
| Dashboard
|--------------------------------------------------------------------------
*/

const getDashboard = asyncHandler(async (req, res) => {
  // Counts
  const totalIssues = await Issue.countDocuments();

  const reported = await Issue.countDocuments({
    status: "Reported",
  });

  const verified = await Issue.countDocuments({
    status: "Verified",
  });

  const inProgress = await Issue.countDocuments({
    status: "In Progress",
  });

  const resolved = await Issue.countDocuments({
    status: "Resolved",
  });

  const rejected = await Issue.countDocuments({
    status: "Rejected",
  });

  // AI Severity
  const criticalIssues = await Issue.countDocuments({
    aiSeverity: "Critical",
  });

  const highSeverity = await Issue.countDocuments({
    aiSeverity: "High",
  });

  const mediumSeverity = await Issue.countDocuments({
    aiSeverity: "Medium",
  });

  const lowSeverity = await Issue.countDocuments({
    aiSeverity: "Low",
  });

  // Top Categories
  const topCategories = await Issue.aggregate([
    {
      $group: {
        _id: "$category",
        count: {
          $sum: 1,
        },
      },
    },
    {
      $sort: {
        count: -1,
      },
    },
  ]);

  // Monthly Reports
  const monthlyReports = await Issue.aggregate([
    {
      $group: {
        _id: {
          year: {
            $year: "$createdAt",
          },
          month: {
            $month: "$createdAt",
          },
        },
        reports: {
          $sum: 1,
        },
      },
    },
    {
      $sort: {
        "_id.year": 1,
        "_id.month": 1,
      },
    },
  ]);

  // Latest Issues
  const latestIssues = await Issue.find()
    .populate("reportedBy", "username")
    .sort({
      createdAt: -1,
    })
    .limit(5);

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        totalIssues,

        reported,

        verified,

        inProgress,

        resolved,

        rejected,

        criticalIssues,

        highSeverity,

        mediumSeverity,

        lowSeverity,

        topCategories,

        monthlyReports,

        latestIssues,
      },
      "Dashboard fetched successfully"
    )
  );
});

module.exports = {
  getDashboard,
};