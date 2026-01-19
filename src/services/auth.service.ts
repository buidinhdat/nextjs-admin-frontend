import {authHttp} from "@/services/http/auth.http";
import {LoginRequestDto, LoginResponseDto} from "@/types/login.dto";
import {ResponseMsgDTO} from "@/types/response.msg.dto";

export const AuthService = {
    async login(data: LoginRequestDto): Promise<ResponseMsgDTO<LoginResponseDto>> {
        const res = await authHttp.post("/api/auth/public/login",data )
        return res.data;
    },

    async refreshToken(): Promise<ResponseMsgDTO<LoginResponseDto>> {
        const res = await authHttp.get("/api/auth/public/refreshToken" )
        return res.data;
    }
};