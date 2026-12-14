import { Request, Response } from "express";
import Teacher from "../models/Teacher.js";

// GET /api/admin/teachers
export const getAllTeachers = async (req: Request, res: Response) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";

    const status =
      typeof req.query.status === "string" ? req.query.status : "all";

    const filter: Record<string, unknown> = {};

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { email: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    if (status === "verified") {
      filter.isEmailVerified = true;
    } else if (status === "unverified") {
      filter.isEmailVerified = false;
    } else if (status !== "all") {
      return res.status(400).json({
        success: false,
        message: "Invalid status filter.",
      });
    }

    const [teachers, totalTeachers, verifiedTeachers] = await Promise.all([
      Teacher.find(filter)
        .select("_id name email isEmailVerified createdAt")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Teacher.countDocuments(filter),

      Teacher.countDocuments({ isEmailVerified: true }),
    ]);

    return res.status(200).json({
      success: true,
      message: "Teachers fetched successfully.",
      data: {
        teachers,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalTeachers / limit),
          totalTeachers,
          limit,
        },
        statistics: {
          totalTeachers: await Teacher.countDocuments(),
          verifiedTeachers,
          unverifiedTeachers:
            (await Teacher.countDocuments()) - verifiedTeachers,
        },
      },
    });
  } catch (error) {
    console.error("Get teachers error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch teachers.",
    });
  }
};
