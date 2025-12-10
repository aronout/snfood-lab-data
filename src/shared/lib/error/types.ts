/**
 * 에러 처리 시스템 타입 정의
 *
 * 서버 메시지를 무시하고 클라이언트 정의 메시지만 사용
 */
import { HttpStatus } from "@/shared/config/types";

/**
 * 에러 심각도
 */
export enum ErrorSeverity {
  /** 정보성 (사용자 안내) */
  INFO = "info",
  /** 경고 (재시도 가능) */
  WARNING = "warning",
  /** 에러 (작업 실패) */
  ERROR = "error",
  /** 치명적 (시스템 오류) */
  CRITICAL = "critical",
}

/**
 * 사용자에게 표시할 에러 정보
 */
export interface UserFacingError {
  /** 사용자용 메시지 (UI에 표시) - sanitized */
  message: string;
  /** 부가 설명 (선택적) */
  description?: string;
  /** 심각도 */
  severity: ErrorSeverity;
}

/**
 * 원본 에러 정보 (로깅용)
 * 개발 환경에서만 사용, 프로덕션에서는 외부로 노출되지 않음
 */
export interface ErrorContext {
  /** 서버에서 받은 원본 code (로깅만, 사용자에게 노출 안됨) */
  originalCode?: string;
  /** 서버에서 받은 원본 message (로깅만, 사용자에게 노출 안됨) */
  originalMessage?: string;
  /** HTTP 상태 */
  httpStatus?: HttpStatus;
  /** 에러 발생 시각 */
  timestamp: string;
  /** 에러 발생 위치 (API endpoint 등) */
  source?: string;
  /** Stack trace (개발 환경에서만) */
  stack?: string;
}

/**
 * HttpStatus를 ErrorSeverity로 매핑
 */
export const HTTP_STATUS_TO_SEVERITY: Record<HttpStatus, ErrorSeverity> = {
  CONTINUE: ErrorSeverity.INFO,
  OK: ErrorSeverity.INFO,
  CREATED: ErrorSeverity.INFO,
  ACCEPTED: ErrorSeverity.INFO,
  NO_CONTENT: ErrorSeverity.INFO,
  BAD_REQUEST: ErrorSeverity.WARNING,
  UNAUTHORIZED: ErrorSeverity.ERROR,
  FORBIDDEN: ErrorSeverity.ERROR,
  NOT_FOUND: ErrorSeverity.WARNING,
  CONFLICT: ErrorSeverity.WARNING,
  INTERNAL_SERVER_ERROR: ErrorSeverity.CRITICAL,
  BAD_GATEWAY: ErrorSeverity.CRITICAL,
  SERVICE_UNAVAILABLE: ErrorSeverity.CRITICAL,
};
