import { AuthRepository } from "../Repository/authRepository";
import { AuthService } from "../services/auth.Service";
import { AuthController } from "../controllers/auth.controller";
import { TokenRepository } from "../Repository/tokenRepository";
import { Pool } from "pg";

export const registerAuth = (db: Pool, userRepo: any, tokenRepo: TokenRepository) => {
    const authRepo = new AuthRepository(db);
    const authService = new AuthService(authRepo, userRepo, tokenRepo);
    const authController = new AuthController(authService);

    return { authRepo, authService, authController };
};
