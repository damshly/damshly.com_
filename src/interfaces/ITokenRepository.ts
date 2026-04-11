import { registerDto} from "../types/Auth";
export interface ITokenRepository {
    mkVerificationToken(registerBody: registerDto, expiresIn: number): Promise<string>;
    mkAccessToken(userId: number): string;
    mkRefreshToken(userId: number): string;
    // MakeToken(registerBody: registerDto,expiresIn:number): Promise<string>;
    saveTempUser(token: string, userData: any, expiry: number): Promise<void>;
    getTempUser(token: string): Promise<any>;
    deleteTempUser(token: string): Promise<void>;
    saveRefreshToken(userId: number, refreshToken: string): Promise<string>;
    getRefreshToken(tokenId: string): Promise<any>;
    deleteRefreshToken(tokenId: string): Promise<void>;
}
