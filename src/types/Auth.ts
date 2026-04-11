export type registerDto = {
    username: string;
    email: string;
    password: string;
}

export type loginDto = {
    email: string;
    password: string;
}
export type LoginTokenDto = {
    accessToken: string;
    refreshTokenId: string;
}
