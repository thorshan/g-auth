import { Router } from "express";
import {
  me,
  registerUser,
  userAuthentication,
} from "../controller/authController.js";
import { auth, attempHandler } from "../middleware/authMiddleware.js";

const router = Router();
router.post("/", registerUser);
router.post("/authentication", attempHandler, userAuthentication);
router.get("/me", auth, me);

export default router;
