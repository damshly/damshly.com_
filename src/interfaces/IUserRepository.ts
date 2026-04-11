import { User } from "../types/User";

export interface IUserRepository {
    findById(id: number): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    findByUsername(username: string): Promise<User | null>;
    createUser(user: Partial<User>): Promise<User>;
    Update(data: Partial<User>, id: number): Promise<User>;
}
