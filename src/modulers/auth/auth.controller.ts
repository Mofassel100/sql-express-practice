import type { Request, Response } from "express";
import { errorMonitor } from "node:events";
import { authService } from "./auth.service";

const authLoging = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUserIntoBD(req.body);
    res.status(200).json({
      success: true,
      message: "User retrived successfully!",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};
export const authController = {
  authLoging,
};
