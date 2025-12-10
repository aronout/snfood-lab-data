"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { tokenManager } from "@/shared/lib/token-manager";

import { useUser } from "../api/use-auth";

/**
 * 인증 가드 컴포넌트
 * @description Layout에서 사용하여 보호된 페이지에 대한 접근 제어
 */
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { data: user, isLoading } = useUser();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  // 클라이언트 마운트 확인 (Hydration 에러 방지)
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    // 로딩 완료 후 user가 없거나 토큰이 유효하지 않으면 홈으로 리다이렉트
    if (isMounted && !isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router, isMounted]);

  // 마운트 전에는 빈 화면 (서버/클라이언트 동일하게 렌더링)
  if (!isMounted) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-gray-900"></div>
          <p className="text-gray-600">로딩 중...</p>
        </div>
      </div>
    );
  }

  // 로딩 중에는 로딩 UI 표시
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-gray-900"></div>
          <p className="text-gray-600">로딩 중...</p>
        </div>
      </div>
    );
  }

  // 토큰 검증 (클라이언트에서만 실행)
  const hasValidToken = tokenManager.hasValidToken();

  // 인증되지 않았거나 토큰이 유효하지 않으면 null 반환 (리다이렉트 대기)
  if (!user || !hasValidToken) {
    return null;
  }

  // 인증 완료 - children 렌더링
  return <>{children}</>;
}
