import { Router } from "express";
import userRoutes from "./users.routes";
import authRoutes from "./auth.routes";
import postRoutes from "./post.routes";
const router = Router();

console.log("hi");

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/posts", postRoutes);

export default router;
