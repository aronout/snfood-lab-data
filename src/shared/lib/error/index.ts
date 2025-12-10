/**
 * 에러 처리 시스템 진입점
 */

export { getUserFacingError } from "./error-handler";
export {
  CONTEXT_ERROR_MESSAGES,
  DEFAULT_ERROR_MESSAGE,
} from "./error-messages";
export type { UserFacingError, ErrorSeverity } from "./types";
export { ErrorSeverity as ErrorSeverityEnum } from "./types";
