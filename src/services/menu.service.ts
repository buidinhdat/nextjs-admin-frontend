import {MenuItem} from "@/types/menu";
import {ResponseMsgDTO} from "@/types/response.msg.dto";
import {authHttp} from "@/services/http/auth.http";


export const MenuService = {
    async getMenus(appCode: string): Promise<ResponseMsgDTO<MenuItem[]>[]> {
        const res = await authHttp.get("/api/auth/users/getMenus?appCode=" + appCode );
        return res.data;
    },
};