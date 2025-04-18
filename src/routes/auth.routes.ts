import { Router } from "express";
import { register,verifyEmail,refreshToken,login,logout } from "../controllers/auth.controller";
import { checkRefreshToken } from "../middleware/Authentication/user";
import { validateregisterData,validateloginData } from "../middleware/validation/user";
const router = Router();

router.post("/register", validateregisterData, register);
router.post("/login",validateloginData, login);
router.post("/logout", logout);
router.post("/refreshToken", checkRefreshToken, refreshToken);
router.get("/verify-email", verifyEmail);

export default router;
