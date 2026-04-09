export type registerForm = {
    username: string;
    email: string;
    password: string;
}

export type loginForm = {
    email: string;
    password: string;
}
export type LoginTokens = {
    accessToken: string;
    refreshTokenId: string;
}
