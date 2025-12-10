import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { tokenManager } from "@/shared/lib/token-manager";

import { LoginFormData, SignUpFormData, User } from "../model/types";
import { fetchUserAPI, loginAPI, logoutAPI, signUpAPI } from "./auth-api";

/**
 * Query Keys
 */
export const authKeys = {
  all: ["auth"] as const,
  user: () => [...authKeys.all, "user"] as const,
};

/**
 * 사용자 정보 조회 hook
 * @description accessToken이 있을 때만 사용자 정보를 가져옴
 */
export const useUser = () => {
  return useQuery({
    queryKey: authKeys.user(),
    queryFn: fetchUserAPI,
    enabled: !!tokenManager.getAccessToken(), // 토큰이 있을 때만 실행
    staleTime: 5 * 60 * 1000, // 5분
    retry: false,
  });
};

/**
 * 로그인 mutation
 */
export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LoginFormData) => loginAPI(data),
    onSuccess: (user: User) => {
      // 사용자 정보를 캐시에 저장
      queryClient.setQueryData(authKeys.user(), user);
    },
  });
};

/**
 * 회원가입 mutation
 */
export const useSignUp = () => {
  return useMutation({
    mutationFn: (data: SignUpFormData) => signUpAPI(data),
  });
};

/**
 * 로그아웃 mutation
 */
export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutAPI,
    onSuccess: () => {
      // 모든 쿼리 캐시 초기화
      queryClient.clear();
    },
  });
};
