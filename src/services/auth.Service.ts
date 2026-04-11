import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { ITokenRepository } from "../interfaces/ITokenRepository";
import { IAuthRepository } from "../interfaces/IAuthRepository";
import { IUserRepository } from "../interfaces/IUserRepository";
import { IAuthService } from "../interfaces/IAuthService";
import { registerDto, loginDto, LoginTokenDto } from "../types/Auth";
import { sendVerificationEmail } from "../services/email.Service";

const jwtSecret = process.env.JWT_SECRET as string
export class AuthService implements IAuthService {
    private  AuthRepo : IAuthRepository
    private  UserRepo : IUserRepository
    private  TokenRepo : ITokenRepository
    constructor(authRepo : IAuthRepository, userRepo : IUserRepository, tokenRepo : ITokenRepository) {
        this.TokenRepo = tokenRepo;
        this.AuthRepo = authRepo;
        this.UserRepo = userRepo;
    }
    createTempUser = async (username: string, email: string, password: string):Promise<boolean> => {
        const isEmailTaken = await this.UserRepo.findByEmail(email);
        if (isEmailTaken) {
            throw { status: 409, message: "This email is already registered." };
        }
        const isUsernameTaken = await this.UserRepo.findByUsername(username);
        if (isUsernameTaken) {
            throw { status: 409, message: "This username is already taken." };
        }
        const userData : registerDto = { username, email, password };
        const token = await this.TokenRepo.mkVerificationToken(userData, 10 * 60 * 1000);
        const sendResult = await sendVerificationEmail(email, token);
        if (!sendResult.success) {
            throw { status: 500, message: "Failed to send verification email." };
        }
        return sendResult.success;
    }
    registerUser = async (token : string) => {
        
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as registerDto;
                       
            if (!decoded) throw { status: 400, message: "Invalid or expired token." };
            const userData  = decoded;
            
            const password_hash = await bcrypt.hash(userData.password, 10);
            const username = userData.username;
            const email = userData.email;
            const createdUser = await this.AuthRepo.saveUser(username, email, password_hash);
         
            const userId : number = createdUser.id;
            await this.TokenRepo.deleteTempUser(token);
            const accessToken =this.TokenRepo.mkAccessToken(userId);
            const refreshToken = this.TokenRepo.mkRefreshToken(userId);
            const refreshTokenId = await this.TokenRepo.saveRefreshToken(userId, refreshToken);
            return { accessToken, refreshTokenId, user: createdUser };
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
        MakeLoginTokens = async (logincredentials: loginDto): Promise<LoginTokenDto> => {
        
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
        
        const refreshTokenId = await this.TokenRepo.saveRefreshToken(user.id, refreshToken);
        return { accessToken: accessToken, refreshTokenId: refreshTokenId };
    }
    logout = async (refreshTokenId: string)  => {
        const refreshToken = await this.TokenRepo.getRefreshToken(refreshTokenId);
        if (!refreshToken) {
            throw { status: 400, message: "Invalid refresh token." };
        }
        await this.TokenRepo.deleteRefreshToken(refreshTokenId);
        return true;
    }
    login = async (logincredentials: loginDto) => {
        const loginTokens = await this.MakeLoginTokens(logincredentials);
        return loginTokens;
    }

    
     }
