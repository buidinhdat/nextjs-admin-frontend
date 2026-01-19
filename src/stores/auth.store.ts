import { create } from "zustand";
import {getUserInfoByToken} from "@/utils/utils";
import {UserLoginInfo} from "@/types/user.login.info";

type AuthState = {
    accessToken: string | null;
    setAccessToken: (accessToken: string | null) => void;
    hydrated: boolean;
    userLoginInfo: UserLoginInfo | null;
    setUserLoginInfo: (userLoginInfo: UserLoginInfo | null) => void;
    hydrate: () => void;

};

export const useAuthStore = create<AuthState>((set) => ({
    accessToken: null,
    hydrated: false,
    userLoginInfo: null,

    hydrate: () => {
        const token = localStorage.getItem("access_token");
        set({
            accessToken: token,
            hydrated: true,
        });
        const userLoginInfo = getUserInfoByToken(token);
        set( {userLoginInfo: userLoginInfo });
    },
    setAccessToken: accessToken => {
        set({ accessToken })
    },
    setUserLoginInfo: userLoginInfo => {
        set({ userLoginInfo })
    }

}));
