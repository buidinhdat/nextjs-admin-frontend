"use client";

import { useSidebar } from "@/context/SidebarContext";
import AppHeader from "@/layout/AppHeader";
import Backdrop from "@/layout/Backdrop";
import React from "react";
import MenuSidebar from "@/layout/MenuSidebar";
import {MenuItem} from "@/types/menu";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();

  // Dynamic class for main content margin based on sidebar state
  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
    ? "lg:ml-[290px]"
    : "lg:ml-[90px]";
  let menus: MenuItem[] = []
  menus = [
      {
          menuId: 1,
          label: "Dashboard",
          path: "/",
          icon: "GridIcon",
          permissionCode: "DASHBOARD",
          isRender: true,
          menuType: "F",
          new: false,
          pro: false
      },
      {
          menuId: 2,
          label: "Quản trị hệ thống",
          path: "/",
          icon: "PageIcon",
          permissionCode: "SYSTEM_PAGE",
          isRender: true,
          menuType: "G",
          new: false,
          pro: false,
          children: [
              {
                  menuId: 3,
                  label: "Danh mục ứng dụng",
                  path: "/application-management",
                  icon: "BoxIcon",
                  permissionCode: "APPLICATION_MANAGEMENT",
                  isRender: true,
                  menuType: "F",
                  new: true,
                  pro: false
              },
              {
                  menuId: 4,
                  label: "Quản lý chức năng hệ thống",
                  path: "/menu-management",
                  icon: "BoxIcon",
                  permissionCode: "MENU-MANAGEMENT",
                  isRender: true,
                  menuType: "F",
                  new: true,
                  pro: true
              },
              {
                  menuId: 5,
                  label: "Quản lý Role",
                  path: "/role-management",
                  icon: "BoxIcon",
                  permissionCode: "ROLE_CATALOG",
                  isRender: true,
                  menuType: "F",
                  new: false,
                  pro: false
              },
              {
                  menuId: 6,
                  label: "Quản lý User",
                  path: "/user-management",
                  icon: "BoxIcon",
                  permissionCode: "USER_CATALOG",
                  isRender: true,
                  menuType: "F",
                  new: false,
                  pro: false
              },
              {
                  menuId: 7,
                  label: "Danh mục quyền",
                  path: "/permission-management",
                  icon: "BoxIcon",
                  permissionCode: "PERMISSION_CATALOG",
                  isRender: true,
                  menuType: "F",
                  new: false,
                  pro: true
              },
              {
                  menuId: 8,
                  label: "Quản lý phân quyền",
                  path: "/grant-permission-management",
                  icon: "BoxIcon",
                  permissionCode: "GRANT_PERMISSION_CATALOG",
                  isRender: true,
                  menuType: "F",
                  new: true,
                  pro: false
              },
          ]
      },
      {
          menuId: 9,
          label: "Báo cáo",
          path: "/",
          icon: "BoxIcon",
          permissionCode: "REPORT_GROUP",
          isRender: true,
          menuType: "F",
          new: false,
          pro: false
      },


  ]



  return (
    <div className="min-h-screen xl:flex">
      {/* Sidebar and Backdrop */}
      {/*<AppSidebar />*/}

      <MenuSidebar menus={menus}></MenuSidebar>
      <Backdrop />
      {/* Main Content Area */}
      <div
        className={`flex-1 transition-all  duration-300 ease-in-out ${mainContentMargin}`}
      >
        {/* Header */}
        <AppHeader />
        {/* Page Content */}
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">{children}</div>
      </div>
    </div>
  );
}
