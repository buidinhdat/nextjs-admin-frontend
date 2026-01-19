export interface MenuItem {
    menuId: number;
    label: string;
    path: string;
    icon?: string;
    permissionCode: string;
    isRender: number;
    menuType: string;
    isNewFeature?: boolean;
    isPro?: boolean;
    children?: MenuItem[];
}
