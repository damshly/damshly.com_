import { User } from "../types/User";

export interface IAuthRepository {
    saveUser(username: string, email: string, password_hash: string): Promise<User>;
    checkPassword(email: string, password: string): Promise<User | null>;
}
