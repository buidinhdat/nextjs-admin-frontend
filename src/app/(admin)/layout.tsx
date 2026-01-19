"use client";

import { useSidebar } from "@/context/SidebarContext";
import AppHeader from "@/layout/AppHeader";
import Backdrop from "@/layout/Backdrop";
import React, {useEffect, useState} from "react";
import MenuSidebar from "@/layout/MenuSidebar";
import {MenuItem} from "@/types/menu";
import {useRouter} from "next/navigation";
import { useMenuStore } from "@/stores/menu.store";
import {useAuthStore} from "@/stores/auth.store";


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();
  const router = useRouter();
  const appCode = process.env.NEXT_PUBLIC_APP_CODE ?? "ADMIN";
  const loadMenus = useMenuStore((s) => s.loadMenus);
  const { accessToken, hydrated, hydrate } = useAuthStore();
  const loading = useMenuStore((s) => s.loading);
  const loaded  = useMenuStore((s) => s.loaded);
    // Dynamic class for main content margin based on sidebar state
  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
    ? "lg:ml-[290px]"
    : "lg:ml-[90px]";

  //Kiểm tra đã login chưa
    // hydrate auth (client-only)
    useEffect(() => {
        hydrate();
    }, [hydrate]);

    // auth guard + load menu
    useEffect(() => {
        if (!hydrated) return;

        if (!accessToken) {
            router.replace("/signin");
            return;
        }

        loadMenus(appCode);
    }, [hydrated, accessToken, loadMenus, router, appCode]);


    if (loading) {
        return null; // hoặc spinner
    }

  return (
    <div className="min-h-screen xl:flex">
      {/* Sidebar and Backdrop */}
      {/*<AppSidebar />*/}

      <MenuSidebar></MenuSidebar>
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
