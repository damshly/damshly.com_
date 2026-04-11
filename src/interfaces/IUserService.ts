export interface IUserService {
    GetUserData(type: "id" | "email" | "username", value: string | string[] | number): Promise<any>;
    updateUserProfile(id: number, data: any): Promise<any>;
}
