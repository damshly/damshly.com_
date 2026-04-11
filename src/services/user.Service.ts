import { IUserRepository } from "../interfaces/IUserRepository";
import {ModifiableProfileData} from "../types/User"
import { IUserService } from "../interfaces/IUserService";
export class UserService implements IUserService {
    private UserRepo : IUserRepository 

    constructor(userRepo : IUserRepository) {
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

    
    async updateUserProfile(id: number, data: ModifiableProfileData) {
    const updatedUser = await this.UserRepo.Update(data, id);
    return updatedUser;
}
}


