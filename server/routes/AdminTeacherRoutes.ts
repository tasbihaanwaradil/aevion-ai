import express from "express";
import { getAllTeachers } from "../controllers/AdminTeacherController.js";
import protectAdmin from "../middlewares/protectAdmin.js";

const router = express.Router();

// Every endpoint in this router requires admin authentication.
router.use(protectAdmin);

router.get("/", getAllTeachers);

export default router;
