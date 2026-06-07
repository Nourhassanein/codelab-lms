import express from "express";

import {
  getMaterials,
  addMaterial,
  deleteMaterial,
  getMaterialsByCourse
} from "../controllers/materialController.js";

const router = express.Router();

router.get("/", getMaterials);

router.get("/:courseId", getMaterialsByCourse);

router.post("/", addMaterial);

router.delete("/:id", deleteMaterial);

export default router;