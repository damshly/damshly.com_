import { User } from "../types/User";
import {LoginTokenDto } from "../types/Auth";
import { loginDto } from "../types/Auth";

export interface IAuthService {
    createTempUser(username: string, email: string, password: string): Promise<boolean>;
    login(logincredentials: loginDto): Promise<LoginTokenDto>;
    registerUser(token: string): Promise<{accessToken: string,refreshTokenId: string,user: User}>;
    logout(refreshTokenId: string): Promise<boolean>;
    
}
