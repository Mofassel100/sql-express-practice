import { Router } from "express";
import { userController } from "./user.controler";

const router = Router();
router.post("/create", userController.createUser);
router.get("/", userController.getAllUser);
router.get("/:id", userController.getSingleUserFromDB);
router.put("/:id", userController.updatedUser);
router.delete("/:id", userController.userDeleted);
export const userRoute = router;
