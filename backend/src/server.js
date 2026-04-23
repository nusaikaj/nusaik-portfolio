import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Message from "./models/Message.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";
const ADMIN_KEY = process.env.ADMIN_KEY || "change-this-secret-key";
const MONGODB_URI = process.env.MONGODB_URI;

app.use(
  cors({
    origin: CLIENT_URL,
  })
);
app.use(express.json());

function sanitizeInput(value = "") {
  return String(value).trim();
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Portfolio backend is running.",
    mongoReadyState: mongoose.connection.readyState,
    timestamp: new Date().toISOString(),
  });
});

app.post("/api/contact", async (req, res) => {
  try {
    const name = sanitizeInput(req.body.name);
    const email = sanitizeInput(req.body.email);
    const subject = sanitizeInput(req.body.subject);
    const message = sanitizeInput(req.body.message);

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const createdMessage = await Message.create({
      name,
      email,
      subject,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Your message has been sent successfully.",
      data: createdMessage,
    });
  } catch (error) {
    console.error("Contact submission failed:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while sending message.",
    });
  }
});

app.get("/api/messages", async (req, res) => {
  try {
    const key = sanitizeInput(req.query.key);

    if (!key || key !== ADMIN_KEY) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Invalid admin key.",
      });
    }

    const messages = await Message.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: messages.length,
      data: messages,
    });
  } catch (error) {
    console.error("Failed to fetch messages:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while reading messages.",
    });
  }
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

async function startServer() {
  try {
    if (!MONGODB_URI) {
      throw new Error("MONGODB_URI is missing in backend/.env");
    }

    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB Atlas connected successfully");

    app.listen(PORT, "0.0.0.0",() => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
