import type { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUser(req.body);

    res.status(201).json({
      success: true,
      message: "User create successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};
const getAllUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUser();
    res.status(200).json({
      success: true,
      message: "User retrived successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};
const getSingleUserFromDB = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.getSingleUserFromDB(id as string);
    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User Not found",
        data: {},
      });
    }
    res.status(200).json({
      success: true,
      message: "User  retrived successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};
// updated user
const updatedUser = async (req: Request, res: Response) => {
  const data = req.body;
  const { id } = req.params;

  try {
    const result = await userService.updatedUser(data, id as string);
    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User Not found",
        data: {},
      });
    }
    res.status(201).json({
      success: true,
      messge: "User data Updated",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      messge: error.message,
      data: error,
    });
  }
};
// user deleted
const userDeleted = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await userService.userDeleted(id as string);

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User Not found",
        data: {},
      });
    }
    res.status(200).json({
      success: true,
      messge: "User deleted successfully",
      data: {},
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      messge: error.message,
      data: error,
    });
  }
};
export const userController = {
  getAllUser,
  createUser,
  getSingleUserFromDB,
  updatedUser,
  userDeleted,
};
