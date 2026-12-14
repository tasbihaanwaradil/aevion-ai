import express from "express";

import {
  setupAdmin,
  loginAdmin,
  verifyAdmin,
  logoutAdmin,
} from "../controllers/AdminAuthController.js";

const router = express.Router();

// Initial Admin setup
router.post("/setup", setupAdmin);

// Admin authentication
router.post("/login", loginAdmin);
router.get("/verify", verifyAdmin);
router.post("/logout", logoutAdmin);

export default router;
