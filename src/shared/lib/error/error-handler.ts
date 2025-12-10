/**
 * 에러 핸들러
 *
 * 서버에서 받은 에러를 사용자 친화적인 메시지로 변환
 * 서버 메시지는 무시하고 클라이언트 정의 메시지만 사용
 */
import { HttpStatus } from "@/shared/config/types";

import { DEFAULT_ERROR_MESSAGE, HTTP_STATUS_MESSAGES } from "./error-messages";
import {
  ErrorContext,
  ErrorSeverity,
  HTTP_STATUS_TO_SEVERITY,
  UserFacingError,
} from "./types";

/**
 * 에러를 사용자 친화적인 메시지로 변환
 *
 * @param error - 원본 에러 (서버 응답, axios 에러, Error 객체 등)
 * @param fallbackMessage - 커스텀 fallback 메시지 (선택적)
 * @returns 사용자에게 표시할 에러 정보
 */
export function getUserFacingError(
  error: unknown,
  fallbackMessage?: string
): UserFacingError {
  // 개발 환경에서만 에러 로깅
  if (process.env.NODE_ENV === "development") {
    logErrorForDevelopment(error);
  }

  // HttpStatus 추출 시도
  const httpStatus = extractHttpStatus(error);

  // HttpStatus가 있으면 그에 맞는 메시지 반환
  if (httpStatus && httpStatus in HTTP_STATUS_MESSAGES) {
    return {
      message: HTTP_STATUS_MESSAGES[httpStatus],
      severity: HTTP_STATUS_TO_SEVERITY[httpStatus],
    };
  }

  // HttpStatus가 없거나 매칭 안되면 fallback 메시지
  return {
    message: fallbackMessage || DEFAULT_ERROR_MESSAGE,
    severity: ErrorSeverity.ERROR,
  };
}

/**
 * 에러에서 HttpStatus 추출
 */
function extractHttpStatus(error: unknown): HttpStatus | null {
  // API 응답 형태: { httpStatus: "OK", ... }
  if (
    error &&
    typeof error === "object" &&
    "httpStatus" in error &&
    typeof error.httpStatus === "string"
  ) {
    return error.httpStatus as HttpStatus;
  }

  // Axios 에러: error.response.data.httpStatus
  if (
    error &&
    typeof error === "object" &&
    "response" in error &&
    error.response &&
    typeof error.response === "object" &&
    "data" in error.response &&
    error.response.data &&
    typeof error.response.data === "object" &&
    "httpStatus" in error.response.data
  ) {
    return error.response.data.httpStatus as HttpStatus;
  }

  return null;
}

/**
 * 개발 환경에서만 에러 로깅
 */
function logErrorForDevelopment(error: unknown): void {
  const context: ErrorContext = {
    timestamp: new Date().toISOString(),
  };

  // 원본 에러 정보 추출 (개발 환경에서만)
  if (error && typeof error === "object") {
    if ("code" in error) {
      context.originalCode = String(error.code);
    }
    if ("message" in error) {
      context.originalMessage = String(error.message);
    }
    if ("httpStatus" in error) {
      context.httpStatus = error.httpStatus as HttpStatus;
    }
    if (error instanceof Error && error.stack) {
      context.stack = error.stack;
    }
  }

  console.group("🔴 Error Details (Development Only)");
  console.error("Original Error:", error);
  console.table(context);
  console.groupEnd();
}
