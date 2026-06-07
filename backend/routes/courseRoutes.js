import express from "express";

import upload from "../middleware/upload.js";

import {
  getCourses,
  getCourseById,
  addCourse,
  updateCourse,
  deleteCourse
} from "../controllers/courseController.js";

const router = express.Router();

router.get("/", getCourses);

router.get("/:id", getCourseById);

router.post(
  "/",
  upload.single("image"),
  addCourse
);

router.put(
  "/:id",
  upload.single("image"),
  updateCourse
);

router.delete(
  "/:id",
  deleteCourse
);

export default router;