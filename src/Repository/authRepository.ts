import { Pool } from "pg";
import {User} from "../types/User";
import { IAuthRepository } from "../interfaces/IAuthRepository";
export class AuthRepository implements IAuthRepository {

    private db : Pool;

    constructor(db : Pool) {
        this.db = db;
    }

    saveUser = async (username: string, email: string, password_hash: string): Promise<User> => {
        const { rows } = await this.db.query<User>(
            `INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email`,
            [username, email, password_hash]
        );

        return rows[0]; 
    }

    checkPassword = async (email: string, password: string): Promise<User | null> => {
        const { rows } = await this.db.query<User>(
            `SELECT * FROM users WHERE email = $1 AND password_hash = crypt($2, password_hash)`,
            [email, password]
        );
        return rows[0];
    }
    }
