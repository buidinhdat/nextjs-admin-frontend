import { jwtDecode } from "jwt-decode";
import {JwtCustomPayload} from "@/types/jwt.payload.dto";

export const getUserInfoByToken = (token: string | null) => {
    if (token != null) {
        const payload = jwtDecode<JwtCustomPayload>(token);
        return payload.info;
    }
    return null;

}