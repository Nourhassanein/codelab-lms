import express from "express";
import cors from "cors";
import "dotenv/config";

import courseRoutes from "./routes/courseRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import materialRoutes from "./routes/materialRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/students", studentRoutes);

app.use("/api/enrollments", enrollmentRoutes);

app.use("/api/materials", materialRoutes);


app.get("/", (req, res) => {
  res.json({
    message: "CodeLab LMS API Running"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});