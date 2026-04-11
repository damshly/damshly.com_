import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { IAuthService } from "../interfaces/IAuthService";
import { ITokenRepository } from "../interfaces/ITokenRepository";
import { User } from "../types/User";

export class AuthController {
    private AuthService : IAuthService
    private TokenRepo : ITokenRepository
    constructor(authService : IAuthService, TokenRepo : ITokenRepository) {
        this.AuthService = authService;
        this.TokenRepo = TokenRepo;
    }
    registerTempUser = async (req: Request, res: Response) => {
        const { username, email, password } = req.body;
        await this.AuthService.createTempUser(username, email, password);
        
        res.status(200).json({ message: "Verification email sent. Please check your inbox." });
    }

    

    verifyEmail = async (req: Request, res: Response) => {
        const { token } = req.query;
        if (!token || typeof token !== "string") {
            res.status(400).json({ error: "Invalid token." });
            return 
        }
        try {
            const user = await this.AuthService.registerUser(token);
            const accessToken = user.accessToken;
            const refreshTokenId = user.refreshTokenId;
            res.cookie("refreshToken", refreshTokenId, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.status(201).json({
            message: "Email verified successfully. User registered!",
            user,
            accessToken
        });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error("Error verifying email:", error);
        res.status(error.status || 500).json({ error: error.message || "Something went wrong." });
    }
    };

     refreshToken = async (req: Request, res: Response) => {
        const refreshTokenId = req.cookies.refreshToken; 
        
        const tokenData = await this.TokenRepo.getRefreshToken(refreshTokenId);
        if (!tokenData) {
            res.status(403).json({ message: "Invalid refresh token" });
            return 
        }
    
        const newAccessToken = jwt.sign({ id: tokenData.userId }, process.env.JWT_SECRET as string, { expiresIn: "15m" });
    
        res.status(200).json({ accessToken: newAccessToken });
}
    
    login = async (req: Request, res: Response) => {
    try {
        const { password, email } = req.body;
        const { accessToken, refreshTokenId } = await this.AuthService.login({ email, password });

        res.cookie("refreshToken", refreshTokenId, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
          });


        console.log("Sending response...");
        res.status(200).json({ accessToken, message: "successful" });
    } catch (error) {
        console.error("Error in login function:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

    logout  = async (req: Request, res: Response) => {
    try {
            
    const refreshTokenId = req.cookies.refreshToken;
     
    const success = await this.AuthService.logout(refreshTokenId);
    if (!success) {
                res.status(400).json({ message: "Invalid refresh token" });
                return;
    }
        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
        });
        res.status(200).json({ message: "Logged out successfully" });
    }
    catch (error) {
        console.error("Error in logout function:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
    

};
}
