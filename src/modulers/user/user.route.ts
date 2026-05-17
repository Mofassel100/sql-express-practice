import { Router } from "express";
import { userController } from "./user.controler";

const router = Router();
router.post("/create", userController.createUser);
router.get("/", userController.getAllUser);
export const userRoute = router;
