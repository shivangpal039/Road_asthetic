const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

const userRoutes = require("./routes/user.routes");
const errorHandler = require("./middleware/error.middleware");

const issueRoutes = require("./routes/issue.routes");
const dashboardRoutes = require("./routes/dashboard.routes");



const app = express();

// Middlewares
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(morgan("dev"));

// Health Check Route
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CivicAI Backend Running 🚀",
  });
});

// Routes
app.use("/api/v1/users", userRoutes);



app.use("/api/v1/issues", issueRoutes);

app.use("/api/v1/dashboard", dashboardRoutes);

// Global Error Handler (Always Last)
app.use(errorHandler);


module.exports = app;