import {UserLoginInfo} from "@/types/user.login.info";

export interface JwtCustomPayload {
    sub: string;
    exp: number;
    info: UserLoginInfo;
}