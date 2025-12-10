"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { tokenManager } from "@/shared/lib/token-manager";

import { UserRole } from "../model/types";

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
  redirectTo?: string;
}

/**
 * 역할 기반 접근 제어 컴포넌트
 * @description 사용자의 role을 확인하여 접근 권한 제어
 * @param allowedRoles - 허용된 역할 목록
 * @param redirectTo - 접근 거부 시 리다이렉트 경로 (기본: "/unauthorized")
 */
export function RoleGuard({
  children,
  allowedRoles,
  redirectTo = "/unauthorized",
}: RoleGuardProps) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkRole = () => {
      const userRole = tokenManager.getUserRole() as UserRole | null;

      if (!userRole) {
        router.replace(redirectTo);
        return;
      }

      // AGENTF_OFFLINE은 basic에도 접근 가능
      const hasAccess =
        allowedRoles.includes(userRole) ||
        (userRole === "AGENTF_OFFLINE" &&
          allowedRoles.includes("AGENTF_ONLINE"));

      if (!hasAccess) {
        router.replace(redirectTo);
        return;
      }

      setIsAuthorized(true);
      setIsChecking(false);
    };

    checkRole();
  }, [allowedRoles, redirectTo, router]);

  // 권한 확인 중
  if (isChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-gray-900"></div>
          <p className="text-gray-600">권한 확인 중...</p>
        </div>
      </div>
    );
  }

  // 권한 없음
  if (!isAuthorized) {
    return null;
  }

  // 권한 있음
  return <>{children}</>;
}
