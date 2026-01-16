export interface MenuItem {
    menuId: number;
    label: string;
    path: string;
    icon?: string;
    permissionCode: string;
    isRender: boolean;
    menuType: string;
    new?: boolean;
    pro?: boolean;
    children?: MenuItem[];
}

export interface DataGetMenu {
    appCode: string
}