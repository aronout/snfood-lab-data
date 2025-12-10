/**
 * HttpStatus
 * @type HttpStatus
 * @description 서버에서 반환하는 HTTP 상태 (실제 응답 기준: "OK", "BAD_REQUEST" 등)
 */
export type HttpStatus =
  | "CONTINUE"
  | "OK"
  | "CREATED"
  | "ACCEPTED"
  | "NO_CONTENT"
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "INTERNAL_SERVER_ERROR"
  | "BAD_GATEWAY"
  | "SERVICE_UNAVAILABLE";

/**
 * API 응답 기본 구조
 * @interface ApiResponse
 * @description 모든 API 응답의 공통 구조
 * @property {string} code - 응답 코드
 * @property {string} message - 응답 메시지
 * @property {string} httpStatus - HTTP 상태 코드
 * @property {Date} timeStamp - 응답 시간
 */
export interface ApiResponse<T = unknown> {
  code: string;
  message: string;
  httpStatus: HttpStatus;
  timeStamp: string;
  data: T;
}
