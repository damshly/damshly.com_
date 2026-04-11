import { Router } from "express";
import { checkRefreshToken } from "../middleware/Authentication/user";
import { validateregisterData,validateloginData } from "../middleware/validation/user";
import {container} from "../ioc/container"
const router = Router();

router.post("/register", validateregisterData, container.authController.registerTempUser);
router.post("/login",validateloginData, container.authController.login);
router.post("/logout", container.authController.logout);
router.post("/refreshToken", checkRefreshToken, container.authController.refreshToken);
router.get("/verify-email", container.authController.verifyEmail);

export default router;
