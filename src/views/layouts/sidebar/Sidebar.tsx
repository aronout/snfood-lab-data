"use client";

import { useEffect, useState } from "react";

import { NAV_ITEMS } from "./constants";

interface ProSidebarProps {
  currentPath: string;
}

/**
 * Pro 레이아웃 사이드바
 * @description 네비게이션 메뉴를 표시하며, 현재 경로에 따라 활성 메뉴를 자동으로 펼침
 */
export function Sidebar({ currentPath }: ProSidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>(
    {}
  );

  // 초기 마운트 시 현재 활성 메뉴를 자동으로 펼침
  useEffect(() => {
    const activeItem = NAV_ITEMS.find((item) =>
      currentPath.startsWith(item.pathPrefix)
    );
    if (activeItem?.subItems) {
      setExpandedMenus({ [activeItem.pathPrefix]: true });
    }
  }, [currentPath]);

  const toggleMenu = (pathPrefix: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [pathPrefix]: !prev[pathPrefix],
    }));
  };

  return (
    <aside className="flex h-full w-[219px] flex-col overflow-hidden border-r border-[#E5E5E5] bg-[#FFFFFF]">
      {/* Navigation */}
      <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-10">
        <div className="flex flex-col gap-2">
        </div>
      </nav>
    </aside>
  );
}
