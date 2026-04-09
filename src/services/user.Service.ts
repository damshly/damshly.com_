import { UserRepository } from "../Repository/userRepository";

export class UserService {
    private UserRepo : UserRepository 

    constructor(userRepo : UserRepository) {
        this.UserRepo = userRepo;
    }

    
    async GetUserData (type: "id" | "email" | "username", value: string | string[] | number) {
        switch (type) {
            case "id":
                return await this.UserRepo.findById(value as number);
            case "email":
                return await this.UserRepo.findByEmail(value as string);
            case "username":
                return await this.UserRepo.findByUsername(value as string);
            default:
                throw new Error("Invalid search type");
        }
    }

    
    updateUser(id: number, data: any) {
        return this.UserRepo.Update(data, id);
    }

}


