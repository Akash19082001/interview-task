require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./config/db");
const cors = require("cors");
// 🔹 Init App
const app = express();
const server = http.createServer(app);


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// 🔹 Socket Setup
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// 🔹 Connect DB
connectDB();

// 🔹 Middleware
app.use(express.json());

// 🔹 Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/messages", require("./routes/messageRoutes"));
app.use("/api/payments", require("./routes/paymentRoutes"));

// 🔹 Controllers
const msgCtrl = require("./controllers/messageController");

// 🔹 Socket Events
io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  socket.on("sendMessage", async (data) => {
    try {
      const saved = await msgCtrl.sendMessage(data);

      // Send to all except sender
      socket.broadcast.emit("receiveMessage", {
        ...saved._doc,
        message: data.message, // decrypted message
      });
    } catch (err) {
      console.error("Socket Error:", err.message);
    }
  });

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

// 🔹 Start Server (ONLY THIS)
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`🔥 Server running on http://localhost:${PORT}`);
});