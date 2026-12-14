import { Request, Response, NextFunction } from "express";
import Admin from "../models/Admin.js";

const protectAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { adminId } = req.session;

    if (!adminId) {
      return res.status(401).json({
        success: false,
        message: "Admin authentication required.",
      });
    }

    const admin = await Admin.findById(adminId).select("_id isActive");

    if (!admin || !admin.isActive) {
      req.session.destroy(() => {});

      return res.status(403).json({
        success: false,
        message: "Admin access denied.",
      });
    }

    next();
  } catch (error) {
    console.error("Admin authentication error:", error);

    return res.status(500).json({
      success: false,
      message: "Authentication failed.",
    });
  }
};

export default protectAdmin;
