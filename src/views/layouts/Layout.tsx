"use client";

import { usePathname, useRouter } from "next/navigation";

import { useLogout } from "@/features/auth";

import ProHeader from "./Header";
import { Sidebar } from "./sidebar/Sidebar";

interface ProLayoutProps {
  children: React.ReactNode;
}

/**
 * Pro 페이지 레이아웃
 * @description Pro 플랜 사용자를 위한 레이아웃 (헤더 + 사이드바 + 컨텐츠)
 */
export function Layout({ children }: ProLayoutProps) {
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

  return (
    <div className="flex h-screen flex-col">
      <ProHeader onLogout={handleLogout} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentPath={pathname} />
        <main className="h-full flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
