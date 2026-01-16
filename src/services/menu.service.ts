import {adminHttp} from "./http/admin.http"
import {MenuItem, DataGetMenu} from "@/types/menu";


export const MenuService = {
    async getMenu(data: DataGetMenu): Promise<MenuItem[]> {
        const res = await adminHttp.post("/api/admin/getMenus",data )
        return res.data;
    },
};