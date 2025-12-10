import { ApiResponse } from "@/shared/config/types";

/**
 * 사용자 역할 타입
 */
export type UserRole = "AGENTF_FOOD" | "AGENTF_OFFLINE" | "AGENTF_ONLINE";

/**
 * 사용자 정보
 */
export interface User {
  name: string;
  recoveryEmail: string | null;
  credits: number;
  membershipType: "FREE" | "PAID";
}

/**
 * 로그인 폼 데이터 (UI 레이어)
 */
export interface LoginFormData {
  email: string;
  password: string;
}

/**
 * 로그인 API 요청 (실제 서버 스펙)
 */
export interface LoginAPIRequest {
  credential: string; // "email:password" 형식
  credentialProvider: "AGENTF_LOCAL";
}

/**
 * 회원가입 폼 데이터 (UI 레이어)
 */
export interface SignUpFormData {
  email: string;
  password: string;
  name: string;
  recoveryEmail?: string;
}

/**
 * 회원가입 API 요청 (실제 서버 스펙)
 */
export interface SignUpAPIRequest {
  name: string;
  credential: string; // "email:password" 형식
  recoveryEmail?: string;
  credentialProvider: "AGENTF_LOCAL";
  userRole: "AGENTF_FOOD";
}

/**
 * 사용자 정보 응답
 */
export type UserResponse = ApiResponse<User>;
