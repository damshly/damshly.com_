import { UserRepository } from "../Repository/userRepository";
import { UserService } from "../services/user.Service";
import { UserController } from "../controllers/users.controller";
import { Pool } from "pg";

export const registerUser = (db: Pool) => {
    const userRepo = new UserRepository(db);
    const userService = new UserService(userRepo);
    const userController = new UserController(userService);

    return { userRepo, userService, userController };
};
