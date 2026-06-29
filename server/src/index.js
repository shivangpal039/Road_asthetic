require("dotenv").config();

const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");

const PORT = process.env.PORT || 5000;

// Create HTTP Server
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    credentials: true,
  },
});

// Make io available throughout the app
global.io = io;

// Socket Connection
io.on("connection", (socket) => {
  console.log(`🟢 Client Connected: ${socket.id}`);

  socket.on("disconnect", () => {
    console.log(`🔴 Client Disconnected: ${socket.id}`);
  });
});

// Database Connection
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log(
      `✅ MongoDB Connected: ${mongoose.connection.host}`
    );

    server.listen(PORT, () => {
      console.log(
        `🚀 Server running on http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error("❌ MongoDB Connection Failed");
    console.error(error);

    process.exit(1);
  }
}

connectDB();

// Graceful Shutdown
process.on("SIGINT", async () => {
  console.log("\n⚠ Closing Server...");

  await mongoose.connection.close();

  console.log("✅ MongoDB Connection Closed");

  process.exit(0);
});