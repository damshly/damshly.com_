export type User = {
    id: number;
    username: string;
    email: string;
    password_hash: string;
    first_name : string;
    last_name : string;
    date_of_birth : Date;
    bio : string;
    updated_at: Date;
    status : string;
    account_type : string;
    is_verified : boolean;
    profile_picture : string;
    location : string;
}

export type ModifiableProfileData = {
    username?: string;
    first_name?: string;
    last_name?: string;
    date_of_birth?: Date;
    bio?: string;
    profile_picture?: string;
    location?: string;
};
