import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { createServer } from "http";
import { Server } from "socket.io";

import userRouter from "./routes/userRoute.js";
import taskRouter from "./routes/taskRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// ✅ Create HTTP server
const server = createServer(app);

// ✅ Attach Socket.IO
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // your frontend
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

// ✅ Socket connection
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// ✅ Make io available in routes/controllers
app.set("io", io);

// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ROUTES
app.use("/api/user", userRouter);
app.use("/api/task", taskRouter);

app.get("/", (req, res) => {
  res.send("API WORKING");
});

// CONNECT DB + START SERVER
connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server Started on http://localhost:${PORT}`);
  });
});
