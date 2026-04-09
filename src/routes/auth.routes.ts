import { Router } from "express";
import { checkRefreshToken } from "../middleware/Authentication/user";
import { validateregisterData,validateloginData } from "../middleware/validation/user";
import { authController } from "../ioc";
const router = Router();

router.post("/register", validateregisterData, authController.register);
router.post("/login",validateloginData, authController.Login);
router.post("/logout", authController.LogOut);
router.post("/refreshToken", checkRefreshToken, authController.refreshToken);
router.get("/verify-email", authController.verifyEmail);

export default router;
