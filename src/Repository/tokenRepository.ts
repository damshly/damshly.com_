import  Redis from "ioredis";
import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { jwtSecret } from "../config/jwt";
import { loginDto, registerDto, LoginTokenDto } from "../types/Auth";
import { ITokenRepository } from "../interfaces/ITokenRepository";

export class TokenRepository implements ITokenRepository {
  private redis:Redis;
  constructor(redis: Redis) {
    this.redis = redis;
  }
        mkVerificationToken = async (registerBody: registerDto,expiresIn:number): Promise<string> => {
        const token = jwt.sign(registerBody, jwtSecret, { expiresIn: expiresIn });
        return token;
    }
    async saveTempUser(token: string, userData: any, expiry: number) {
        await this.redis.setex(`verify:${token}`, expiry, JSON.stringify(userData));
    }

      async getTempUser(token: string) {
        const data = await this.redis.get(`verify:${token}`);
        return data ? JSON.parse(data) : null;
    }

      async deleteTempUser(token: string) {
        await this.redis.del(`verify:${token}`);
    }


    async saveRefreshToken(userId: number, refreshToken: string) {
        console.log(userId, refreshToken, "saving refresh token");

        const tokenId = randomUUID(); // generate a unique id for each refresh token
        const hashedToken = await bcrypt.hash(refreshToken, 10); // hash the token

        await this.redis.setex(`refresh:${tokenId}`, 7 * 24 * 60 * 60, JSON.stringify({ userId, hashedToken }));
        console.log("refresh token saved");
        const data = await this.redis.get(`refresh:${tokenId}`);
        console.log(data);

        return tokenId; // return the token id, not the token itself
    }

    async getRefreshToken(tokenId: string) {
        const data = await this.redis.get(`refresh:${tokenId}`);
        return data ? JSON.parse(data) : null;
    }

    async deleteRefreshToken(tokenId: string) {
        await this.redis.del(`refresh:${tokenId}`);
    }
  mkAccessToken(userId: number) {
    const accessToken = jwt.sign({ id: userId }, process.env.JWT_SECRET as string, { expiresIn: "15m" });
    return accessToken;
  }
  mkRefreshToken(userId: number) {
    const refreshToken = jwt.sign({ id: userId }, process.env.JWT_SECRET as string, { expiresIn: "7d" });
    return refreshToken;
  }

      MakeToken = async (registerBody: registerDto,expiresIn:number): Promise<string> => {
        const token = jwt.sign(registerBody, jwtSecret, { expiresIn: expiresIn });
        return token;
    }


}
