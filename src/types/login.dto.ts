export interface LoginRequestDto {
    username: string;
    password: string;
    tenantCode: string;
}

export interface LoginResponseDto {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}