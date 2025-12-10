"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { ChevronDown } from "lucide-react";

import { useLogout } from "@/features/auth";
import { ReportHeaderLogo } from "@/shared/ui/Logo";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

interface BasicLayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  href: string;
  label: string;
  icon: string;
  pathPrefix: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/basic/analysis",
    label: "상품 분석",
    icon: "/pro/layout/icon-2.svg",
    pathPrefix: "/basic/analysis",
  },
];

/**
 * Basic 페이지 레이아웃
 * @description Basic 플랜 사용자를 위한 레이아웃 (헤더 + 사이드바 + 컨텐츠)
 */
export function BasicLayout({ children }: BasicLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { mutate: logout } = useLogout();

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        router.push("/login");
      },
    });
  };

  const currentPath = pathname;

  const navItemClass = (active: boolean) =>
    [
      "flex items-center gap-2 px-3 py-2 font-bold rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400",
      active
        ? "bg-[#F5F5F5] text-[#19191C] border border-[#E5E5E5]"
        : "text-[#666666] hover:bg-[#F5F5F5]",
    ].join(" ");

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#E5E5E5] bg-white">
        <div className="flex h-16 w-[200px] shrink-0 items-center justify-center border-b border-[#E5E5E5]">
          <ReportHeaderLogo />
        </div>

        <div className="flex w-full items-center justify-end gap-6 px-5">
          {/* BASIC/PRO 드롭다운 */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="flex w-[180px] min-w-0 items-center gap-1 rounded-lg border-[#ADAEB3] px-8 py-5 transition-all duration-200"
              >
                <div className="flex h-5 w-11 shrink-0 items-center justify-center rounded-full bg-[#393A3F] px-2 text-[9px] font-bold text-white">
                  BASIC
                </div>
                <div className="truncate text-base font-bold text-[#19191C]">
                  상품 분석
                </div>
                <ChevronDown className="h-4 w-4 shrink-0 text-[#19191C]" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[180px]">
              <DropdownMenuItem
                onClick={() => router.push("/pro/brand-report")}
                className="flex cursor-pointer items-center gap-2"
              >
                <div className="flex h-5 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#558EFF] to-[#C525FF] px-2 text-[9px] font-bold text-white">
                  PRO
                </div>
                <div className="truncate text-base font-bold text-[#19191C]">
                  Chat 리포트
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => router.push("/basic/analysis")}
                className="flex cursor-pointer items-center gap-2"
              >
                <div className="flex h-5 w-11 shrink-0 items-center justify-center rounded-full bg-[#393A3F] px-2 text-[9px] font-bold text-white">
                  BASIC
                </div>
                <div className="truncate text-base font-bold text-[#19191C]">
                  상품 분석
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            onClick={handleLogout}
            className="rounded-lg px-3 py-2 text-sm font-bold text-[#ADAEB3]"
          >
            로그아웃
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="flex h-full w-[219px] flex-col overflow-hidden border-r border-[#E5E5E5] bg-[#FFFFFF]">
          <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-10">
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath.startsWith(item.pathPrefix);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={navItemClass(isActive)}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="h-full flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
