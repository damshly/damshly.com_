import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { saveRefreshToken } from "./redis.Service";
import { AuthRepository } from "../Repository/authRepository";
import { UserRepository } from "../Repository/userRepository";
import { registerForm, loginForm, LoginTokens } from "../types/Auth";

const jwtSecret = process.env.JWT_SECRET as string
export class AuthService {
    private  AuthRepo : AuthRepository
    private  UserRepo : UserRepository
    
    constructor(authRepo : AuthRepository, userRepo : UserRepository) {
        this.AuthRepo = authRepo;
        this.UserRepo = userRepo;
    }
    registerUser = async (username: string, email: string, password: string) => {
        
        try {
            const password_hash = await bcrypt.hash(password, 10);
            const createdUser = await this.AuthRepo.RegisterUser(username, email, password_hash);
            return createdUser;
            
        } catch (error: any) {
            if (error.code === "23505") { 
                if (error.detail.includes("email")) {
                    throw { status: 409, message: "This email is already registered." };
                } else if (error.detail.includes("username")) {
                    throw { status: 409, message: "This username is already taken." };
                }
            }
            throw { status: 500, message: "An unexpected error occurred." };
        }
    }
    MakeToken = async (registerBody: registerForm,expiresIn:number): Promise<string> => {
        const token = jwt.sign(registerBody, jwtSecret, { expiresIn: expiresIn });
        return token;
    }

    MakeLoginTokens = async (logincredentials: loginForm): Promise<LoginTokens> => {
        
        const user = await this.UserRepo.findByEmail(logincredentials.email);
        if (!user) {
            throw { status: 401, message: "Invalid credentials1." };
        }
        const isMatch = await bcrypt.compare(logincredentials.password, user.password_hash);
        if (!isMatch) {
            throw { status: 401, message: "Invalid credentials2." };
        }
        
        const accessToken = jwt.sign({ id: logincredentials.email}, jwtSecret, { expiresIn: "15m" });
        const refreshToken = jwt.sign({ id: logincredentials.email }, jwtSecret, { expiresIn: "7d" });
        
        const refreshTokenId = await saveRefreshToken(user.id, refreshToken);
        return { accessToken: accessToken, refreshTokenId: refreshTokenId };
    }     }
