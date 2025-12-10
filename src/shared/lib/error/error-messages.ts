/**
 * 에러 메시지 매핑
 *
 * 서버 메시지를 무시하고 클라이언트에서 정의한 안전한 메시지만 사용
 */
import { HttpStatus } from "@/shared/config/types";

/**
 * HTTP 상태별 사용자용 에러 메시지
 */
export const HTTP_STATUS_MESSAGES: Record<HttpStatus, string> = {
  CONTINUE: "요청을 처리하고 있습니다.",
  OK: "요청이 성공적으로 처리되었습니다.",
  CREATED: "리소스가 성공적으로 생성되었습니다.",
  ACCEPTED: "요청이 접수되었습니다.",
  NO_CONTENT: "처리가 완료되었습니다.",
  BAD_REQUEST: "잘못된 요청입니다. 입력 내용을 확인해주세요.",
  UNAUTHORIZED: "로그인이 필요하거나 인증이 만료되었습니다.",
  FORBIDDEN: "접근 권한이 없습니다.",
  NOT_FOUND: "요청하신 정보를 찾을 수 없습니다.",
  CONFLICT: "이미 존재하는 데이터입니다.",
  INTERNAL_SERVER_ERROR: "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
  BAD_GATEWAY: "서버 연결에 실패했습니다. 잠시 후 다시 시도해주세요.",
  SERVICE_UNAVAILABLE:
    "서비스를 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도해주세요.",
};

/**
 * 컨텍스트별 에러 메시지
 * 특정 상황에서 더 구체적인 메시지 제공
 */
export const CONTEXT_ERROR_MESSAGES = {
  // 인증 관련
  auth: {
    login: "로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.",
    signup: "회원가입에 실패했습니다. 입력 정보를 확인해주세요.",
    logout: "로그아웃에 실패했습니다. 다시 시도해주세요.",
    tokenExpired: "로그인이 만료되었습니다. 다시 로그인해주세요.",
    emailExists: "이미 사용 중인 이메일입니다.",
  },

  // 채팅 관련
  chat: {
    create: "채팅방 생성에 실패했습니다. 다시 시도해주세요.",
    send: "메시지 전송에 실패했습니다. 다시 시도해주세요.",
    load: "채팅 내역을 불러오는데 실패했습니다.",
    sseConnection: "실시간 연결에 실패했습니다. 새로고침 후 다시 시도해주세요.",
  },

  // 파일 관련
  file: {
    upload: "파일 업로드에 실패했습니다. 다시 시도해주세요.",
    sizeExceeded: "파일 크기가 제한을 초과했습니다.",
    typeNotSupported: "지원하지 않는 파일 형식입니다.",
    tooMany: "최대 업로드 개수를 초과했습니다.",
  },

  // 쿼리 관련
  query: {
    execution: "쿼리 실행에 실패했습니다. 다시 시도해주세요.",
    timeout: "쿼리 실행 시간이 초과되었습니다.",
    suggestions: "추천 쿼리를 불러오는데 실패했습니다.",
  },

  // 데이터 관련
  data: {
    notFound: "요청하신 데이터를 찾을 수 없습니다.",
    loadFailed: "데이터를 불러오는데 실패했습니다.",
  },

  // 권한 관련
  permission: {
    denied: "접근 권한이 없습니다.",
    planUpgradeRequired: "Pro 플랜에서 사용 가능한 기능입니다.",
  },

  // 일반
  general: {
    networkError: "네트워크 연결을 확인해주세요.",
    unknownError: "오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
  },
} as const;

/**
 * 기본 fallback 메시지
 */
export const DEFAULT_ERROR_MESSAGE =
  "오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
