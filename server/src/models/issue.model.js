const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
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

    images: [
      {
        type: String,
      },
    ],

    location: {
      latitude: Number,
      longitude: Number,
      address: String,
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

    upvotes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    aiCategory: {
      type: String,
      default: "",
    },

    aiSeverity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Low",
    },
    department: {
    type: String,
    default: "",
    },

    summary: {
    type: String,
    default: "",
    },
    verifiedUsers: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
],

verificationCount: {
  type: Number,
  default: 0,
},

  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Issue", issueSchema);