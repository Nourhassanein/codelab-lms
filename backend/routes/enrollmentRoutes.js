import express from "express";

import {
  getEnrollments,
  addEnrollment,
  deleteEnrollment
} from "../controllers/enrollmentController.js";

const router = express.Router();

router.get("/", getEnrollments);

router.post("/", addEnrollment);

router.delete("/:id", deleteEnrollment);

export default router;