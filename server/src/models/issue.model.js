const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 120,
    },

    description: {
      type: String,
      required: true,
      minlength: 15,
      maxlength: 1000,
    },

    category: {
      type: String,
      enum: [
        "Pothole",
        "Garbage",
        "Street Light",
        "Water Leakage",
        "Road Damage",
        "Other",
      ],
      default: "Other",
    },

    images: {
      type: [String],
      default: [],
    },

    location: {
      latitude: {
        type: Number,
        required: true,
      },

      longitude: {
        type: Number,
        required: true,
      },

      address: {
        type: String,
        default: "",
      },
    },

    status: {
      type: String,
      enum: [
        "Reported",
        "Verified",
        "In Progress",
        "Resolved",
        "Rejected",
      ],
      default: "Reported",
    },

    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    upvotes: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
      ],
      default: [],
    },

    verifiedUsers: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
      ],
      default: [],
    },

    verificationCount: {
      type: Number,
      default: 0,
    },

    aiCategory: {
      type: String,
      default: "",
    },

    aiSeverity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Low",
    },

    aiConfidence: {
      type: Number,
      default: 0,
    },

    department: {
      type: String,
      default: "",
    },

    summary: {
      type: String,
      default: "",
    },

    priority: {
      type: String,
      enum: ["Normal", "Urgent"],
      default: "Normal",
    },

    resolvedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

issueSchema.index({ status: 1 });
issueSchema.index({ category: 1 });
issueSchema.index({ reportedBy: 1 });
issueSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Issue", issueSchema);