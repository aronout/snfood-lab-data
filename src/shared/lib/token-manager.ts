/**
 * JWT 토큰 Payload 타입
 */
interface JWTPayload {
  exp: number;
  roles?: string[];
  [key: string]: unknown;
}

/**
 * 토큰 저장 키
 * @constant TOKEN_KEY
 * @description localStorage에 토큰을 저장할 때 사용하는 키값
 */
const TOKEN_KEY = "accessToken";

/**
 * 사용자 역할 저장 키
 * @constant USER_ROLE_KEY
 * @description localStorage에 사용자 역할을 저장할 때 사용하는 키값
 */
const USER_ROLE_KEY = "userRole";

/**
 * 토큰 관리자
 * @namespace tokenManager
 * @description JWT 토큰의 저장, 조회, 검증을 담당하는 유틸리티
 * @example
 * ```typescript
 * // 토큰 저장
 * tokenManager.setAccessToken("eyJhbGciOiJIUzI1NiIs...");
 *
 * // 토큰 조회
 * const token = tokenManager.getAccessToken();
 *
 * // 토큰 유효성 검사
 * if (tokenManager.hasValidToken()) {
 *   // 유효한 토큰이 있음
 * }
 *
 * // 토큰 삭제
 * tokenManager.clearToken();
 * ```
 */
export const tokenManager = {
  /**
   * 액세스 토큰 조회
   * @function getAccessToken
   * @returns {string | null} 저장된 액세스 토큰 또는 null
   * @description localStorage에서 액세스 토큰을 가져옴 (SSR 환경에서는 null 반환)
   */
  getAccessToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(TOKEN_KEY);
  },

  /**
   * 액세스 토큰 저장
   * @function setAccessToken
   * @param {string} token - 저장할 JWT 토큰
   * @returns {void}
   * @description localStorage에 액세스 토큰을 저장 (SSR 환경에서는 무시)
   */
  setAccessToken: (token: string): void => {
    if (typeof window !== "undefined") localStorage.setItem(TOKEN_KEY, token);
  },

  /**
   * 토큰 삭제
   * @function clearToken
   * @returns {void}
   * @description localStorage에서 토큰을 완전히 제거
   */
  clearToken: (): void => {
    if (typeof window !== "undefined") localStorage.removeItem(TOKEN_KEY);
  },

  /**
   * 토큰 유효성 검증
   * @function hasValidToken
   * @returns {boolean} 토큰이 유효하면 true, 그렇지 않으면 false
   * @description JWT 토큰의 만료시간을 확인하여 유효성을 검증
   * @example
   * ```typescript
   * if (tokenManager.hasValidToken()) {
   *   // 유효한 토큰이 존재함
   *   console.log("User is authenticated");
   * } else {
   *   // 토큰이 없거나 만료됨
   *   console.log("User needs to login");
   * }
   * ```
   */
  hasValidToken: (): boolean => {
    const token = tokenManager.getAccessToken();
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  },

  /**
   * JWT 토큰 디코딩
   * @function decodeToken
   * @returns {JWTPayload | null} 디코딩된 토큰 payload 또는 null
   * @description JWT 토큰의 payload를 디코딩하여 반환
   */
  decodeToken: (): JWTPayload | null => {
    const token = tokenManager.getAccessToken();
    if (!token) return null;

    try {
      return JSON.parse(atob(token.split(".")[1])) as JWTPayload;
    } catch {
      return null;
    }
  },

  /**
   * 사용자 역할 조회
   * @function getUserRole
   * @returns {string | null} 저장된 사용자 역할 또는 null
   * @description localStorage에서 사용자 역할을 가져옴 (SSR 환경에서는 null 반환)
   */
  getUserRole: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(USER_ROLE_KEY);
  },

  /**
   * 사용자 역할 저장
   * @function setUserRole
   * @param {string} role - 저장할 사용자 역할
   * @returns {void}
   * @description localStorage에 사용자 역할을 저장 (SSR 환경에서는 무시)
   */
  setUserRole: (role: string): void => {
    if (typeof window !== "undefined")
      localStorage.setItem(USER_ROLE_KEY, role);
  },

  /**
   * 사용자 역할 삭제
   * @function clearUserRole
   * @returns {void}
   * @description localStorage에서 사용자 역할을 제거
   */
  clearUserRole: (): void => {
    if (typeof window !== "undefined") localStorage.removeItem(USER_ROLE_KEY);
  },

  /**
   * 토큰에서 사용자 역할 추출 및 저장
   * @function extractAndSaveUserRole
   * @returns {string | null} 추출된 사용자 역할 또는 null
   * @description accessToken을 디코딩하여 roles 배열의 첫 번째 값을 추출하고 localStorage에 저장
   */
  extractAndSaveUserRole: (): string | null => {
    const payload = tokenManager.decodeToken();

    if (
      !payload ||
      !payload.roles ||
      !Array.isArray(payload.roles) ||
      payload.roles.length === 0
    ) {
      console.warn("⚠️ roles not found in token payload");
      return null;
    }

    const userRole = payload.roles[0]; // 첫 번째 role 사용
    tokenManager.setUserRole(userRole);
    return userRole;
  },
};
