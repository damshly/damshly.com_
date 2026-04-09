import pool from "./config/database";
import { AuthService } from "./services/auth.Service";
import { AuthRepository } from "./Repository/authRepository";
import { UserRepository } from "./Repository/userRepository";
import { AuthController } from "./controllers/auth.controller";


const authRepo = new AuthRepository(pool);
const userRepo = new UserRepository(pool);
const authService = new AuthService(authRepo, userRepo);
export const authController = new AuthController(authService);
