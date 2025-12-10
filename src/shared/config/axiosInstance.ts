import axios from "axios";
import { toast } from "sonner";

import { refreshTokenAPI } from "@/features/auth";

import { CONTEXT_ERROR_MESSAGES, getUserFacingError } from "../lib/error";
import { tokenManager } from "../lib/token-manager";
import { BASE_URL } from "./baseUrl";

const axiosInstance = axios.create({
  baseURL: BASE_URL || "",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// 요청 인터셉터 - localStorage에서 토큰 가져오기
axiosInstance.interceptors.request.use(
  (config) => {
    const token = tokenManager.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 응답 인터셉터
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Timeout 에러 처리
    if (error.code === "ECONNABORTED" || error.message.includes("timeout")) {
      const userError = getUserFacingError(
        error,
        CONTEXT_ERROR_MESSAGES.general.networkError
      );
      toast.error(userError.message);
      return Promise.reject(error);
    }

    // 네트워크 에러 처리 (서버 응답 없음)
    if (!error.response) {
      const userError = getUserFacingError(
        error,
        CONTEXT_ERROR_MESSAGES.general.networkError
      );
      toast.error(userError.message);
      return Promise.reject(error);
    }

    // 401 에러 - 토큰 갱신 시도
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // refreshToken API 호출 (httpOnly 쿠키의 refreshToken 자동 전송)
        await refreshTokenAPI();

        // 새로운 accessToken으로 재시도
        const newToken = tokenManager.getAccessToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // 토큰 갱신 실패 시 로그아웃 처리
        tokenManager.clearToken();
        tokenManager.clearUserRole();

        if (typeof window !== "undefined") {
          toast.error(CONTEXT_ERROR_MESSAGES.auth.tokenExpired);
          window.location.href = "/";
        }

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
