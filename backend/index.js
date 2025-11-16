import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./config/db.js";
import userRouter from "./routes/user.js";
import courseRouter from "./routes/course.js";
import lessonRouter from "./routes/lesson.js";
import purchaseRouter from "./routes/purchase.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.static("public/images"));
app.use(express.json());
app.use(cors());

// Routes
app.use("/user",userRouter);
app.use("/course",courseRouter);
app.use("/lesson",lessonRouter);
app.use("/purchase",purchaseRouter);

// تشغيل السيرفر
connectDB();
app.listen(PORT, () => console.log(`✅ Server running on port http://localhost:${PORT}`));
