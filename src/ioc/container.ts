import pool from "../config/database";
import redis from "../config/redis";
import { TokenRepository } from "../Repository/tokenRepository";
import { UserRepository } from "../Repository/userRepository";
import { registerAuth } from "./auth.module";
import { registerUser } from "./user.module";
class Container {
    private readonly db = pool;
    private readonly redis = redis;
    private readonly tokenRepo = new TokenRepository(this.redis);
    public readonly userRepo = new UserRepository(this.db);

    private readonly authModule = registerAuth(this.db, this.userRepo, this.tokenRepo);
    private readonly userModule = registerUser(this.db);


    public readonly userController = this.userModule.userController;
    public readonly userService = this.userModule.userService;
    
    public readonly authController = this.authModule.authController;
    public readonly authService = this.authModule.authService;
    
}

export const container = new Container();
