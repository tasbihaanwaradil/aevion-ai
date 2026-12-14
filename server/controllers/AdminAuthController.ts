import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { timingSafeEqual } from "crypto";
import Admin from "../models/Admin.js";

// ======================
// CREATE FIRST ADMIN
// ======================
export const setupAdmin = async (req: Request, res: Response) => {
  try {
    const setupKey = req.get("x-admin-setup-key");
    const configuredKey = process.env.ADMIN_SETUP_KEY;

    if (!configuredKey || !setupKey) {
      return res.status(403).json({
        success: false,
        message: "Admin setup is not authorized.",
      });
    }

    const suppliedBuffer = Buffer.from(setupKey);
    const configuredBuffer = Buffer.from(configuredKey);

    if (
      suppliedBuffer.length !== configuredBuffer.length ||
      !timingSafeEqual(suppliedBuffer, configuredBuffer)
    ) {
      return res.status(403).json({
        success: false,
        message: "Invalid setup key.",
      });
    }

    // Only allow the first Admin account.
    const existingAdminCount = await Admin.countDocuments();

    if (existingAdminCount > 0) {
      return res.status(403).json({
        success: false,
        message: "Admin setup has already been completed.",
      });
    }

    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    if (password.length < 12) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 12 characters.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingEmail = await Admin.findOne({
      email: normalizedEmail,
    });

    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: "An Admin with this email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await Admin.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      isActive: true,
    });

    return res.status(201).json({
      success: true,
      message: "First Admin account created successfully.",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (error) {
    console.error("Admin setup error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create Admin account.",
    });
  }
};

// ======================
// ADMIN LOGIN
// ======================
export const loginAdmin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();

    const admin = await Admin.findOne({
      email: normalizedEmail,
    }).select("+password");

    if (!admin || !admin.isActive) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    req.session.regenerate(async (error) => {
      if (error) {
        console.error("Admin session error:", error);

        return res.status(500).json({
          success: false,
          message: "Unable to create admin session.",
        });
      }

      try {
        req.session.adminId = admin._id.toString();

        admin.lastLoginAt = new Date();
        await admin.save();

        return res.status(200).json({
          success: true,
          message: "Admin login successful.",
          admin: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
          },
        });
      } catch (saveError) {
        console.error("Admin login error:", saveError);

        return res.status(500).json({
          success: false,
          message: "Unable to complete admin login.",
        });
      }
    });
  } catch (error) {
    console.error("Admin login error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong during login.",
    });
  }
};

// ======================
// VERIFY ADMIN SESSION
// ======================
export const verifyAdmin = async (req: Request, res: Response) => {
  try {
    const { adminId } = req.session;

    if (!adminId) {
      return res.status(401).json({
        success: false,
        message: "Admin not authenticated.",
      });
    }

    const admin = await Admin.findById(adminId).select("name email isActive");

    if (!admin || !admin.isActive) {
      req.session.destroy(() => {});

      return res.status(401).json({
        success: false,
        message: "Admin session is no longer valid.",
      });
    }

    return res.status(200).json({
      success: true,
      admin,
    });
  } catch (error) {
    console.error("Admin verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to verify admin session.",
    });
  }
};

// ======================
// ADMIN LOGOUT
// ======================
export const logoutAdmin = async (req: Request, res: Response) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        success: false,
        message: "Unable to log out.",
      });
    }

    res.clearCookie("connect.sid");

    return res.status(200).json({
      success: true,
      message: "Admin logged out successfully.",
    });
  });
};
