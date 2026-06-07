import express from "express";

import {
  getStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
  getMyCourses
} from "../controllers/studentController.js";

const router = express.Router();

router.get("/my-courses/:id", getMyCourses);

router.get("/", getStudents);

router.get("/:id", getStudentById);

router.post("/", addStudent);

router.put("/:id", updateStudent);

router.delete("/:id", deleteStudent);

export default router;