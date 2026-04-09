import {Pool} from "pg";
import bcrypt from "bcryptjs";
import { User } from "../types/User";

export class UserRepository {
    

        private db : Pool;

        constructor(db : Pool) {
            this.db = db;
        }

    async findById(id: number): Promise<User | null> {
    const { rows } = await this.db.query<User>(
            "SELECT id, username, email, first_name, last_name, date_of_birth, bio, updated_at, status, account_type, is_verified, profile_picture, location FROM users WHERE id = $1",
            [id]
        );
        return rows[0];
        }
    async findByEmail(email: string): Promise<User | null> {
        const { rows } = await this.db.query<User>("SELECT * FROM users WHERE email = $1", [email]);
        return rows[0] || null;
    }

    async findByUsername(username: string): Promise<User | null> {
        const { rows } = await this.db.query<User>("SELECT * FROM users WHERE username = $1", [username]);
        return rows[0] || null;
    }

    
    async createUser(user: Partial<User>) {
        const { username, email, password_hash } = user;

        if (!password_hash) {
            throw new Error("❌ enter the password");
        }


        const saltRounds = 10;
        user.password_hash = await bcrypt.hash(password_hash, saltRounds);

        const { rows } = await this.db.query<User>(
            `INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email`,
            [username, email, user.password_hash]
        );

        return rows[0]; 
    }

    async Update(columns: Partial<User>, id: number)  {
    
    const allowedKeys = new Set([
        "username",
        "first_name",
        "last_name",
        "date_of_birth",
        "bio",
        "profile_picture",
        "location"
    ]);

    const keys: string[] = [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const values: any[] = [];

   
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    Object.entries(columns).forEach(([key, value], index) => {
        if (allowedKeys.has(key)) {
            keys.push(`${key} = $${keys.length + 1}`);
            values.push(value);
        }
    });

    
    if (keys.length === 0) {
        throw new Error("error in sent data");
    }
    
   
    const query = `
        UPDATE users 
        SET ${keys.join(", ")}
        WHERE id = $${values.length + 1} 
        RETURNING *;
    `;
    
    
    await this.db.query<User>(query, [...values, id]);
    const { rows } = await this.db.query<User>(
        "SELECT id, username, email, first_name, last_name, date_of_birth, bio, updated_at, status, account_type, is_verified, profile_picture, location FROM users WHERE id = $1",
        [id]
    );
    
    return rows[0]; 
}

}
