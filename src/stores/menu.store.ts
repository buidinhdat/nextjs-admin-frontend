// src/stores/menu.store.ts
import { create } from "zustand";
import { MenuItem } from "@/types/menu";
import { MenuService } from "@/services/menu.service";

type MenuState = {
    menus: MenuItem[];
    loading: boolean;
    loaded: boolean;
    loadMenus: (appCode:string) => Promise<void>;
    clear: () => void;
};

export const  useMenuStore = create<MenuState>((set, get) => ({
    menus: [],
    loading: false,
    loaded: false,

    loadMenus: async (appCode:string ) => {
        if (get().loaded) return;

        set({ loading: true });

        try {
            const res = await MenuService.getMenus(appCode);
            set({
                menus: res.data,
                loaded: true,
            });
        } finally {
            set({ loading: false });
        }
    },

    clear: () => set({ menus: [], loaded: false }),
}));
