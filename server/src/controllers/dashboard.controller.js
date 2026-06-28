const Issue = require("../models/issue.model");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");

const getDashboard = asyncHandler(async (req, res) => {

    const totalIssues = await Issue.countDocuments();

    const reported = await Issue.countDocuments({
        status: "Reported"
    });

    const verified = await Issue.countDocuments({
        status: "Verified"
    });

    const inProgress = await Issue.countDocuments({
        status: "In Progress"
    });

    const resolved = await Issue.countDocuments({
        status: "Resolved"
    });

    const criticalIssues = await Issue.countDocuments({
        aiSeverity: "Critical"
    });

    const topCategories = await Issue.aggregate([
        {
            $group: {
                _id: "$category",
                count: {
                    $sum: 1
                }
            }
        },
        {
            $sort: {
                count: -1
            }
        }
    ]);

    return res.status(200).json(
        new ApiResponse(
            200,
            {
                totalIssues,
                reported,
                verified,
                inProgress,
                resolved,
                criticalIssues,
                topCategories
            },
            "Dashboard fetched successfully"
        )
    );

});

const monthlyReports = await Issue.aggregate([
  {
    $group: {
      _id: {
        year: { $year: "$createdAt" },
        month: { $month: "$createdAt" }
      },
      reports: { $sum: 1 }
    }
  },
  {
    $sort: {
      "_id.year": 1,
      "_id.month": 1
    }
  }
]);

module.exports = {
    getDashboard
};