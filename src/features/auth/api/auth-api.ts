import { BASE_URL } from "@/shared/config/baseUrl";
import { ApiResponse } from "@/shared/config/types";
import { tokenManager } from "@/shared/lib/token-manager";

import {
  LoginAPIRequest,
  LoginFormData,
  SignUpAPIRequest,
  SignUpFormData,
  User,
  UserResponse,
} from "../model/types";

/**
 * API 에러 응답 처리 헬퍼
 * @description 서버에서 반환한 ApiResponse의 message를 파싱하여 throw
 */
const handleAPIError = async (
  response: Response,
  defaultMessage: string
): Promise<never> => {
  const errorData: ApiResponse<null> = await response.json();
  throw new Error(errorData.message || defaultMessage);
};

/**
 * 로그인 폼 데이터를 API 요청으로 변환
 */
const toLoginAPIRequest = (data: LoginFormData): LoginAPIRequest => ({
  credential: `${data.email}:${data.password}`,
  credentialProvider: "AGENTF_LOCAL",
});

/**
 * 회원가입 폼 데이터를 API 요청으로 변환
 */
const toSignUpAPIRequest = (data: SignUpFormData): SignUpAPIRequest => ({
  name: data.name,
  credential: `${data.email}:${data.password}`,
  recoveryEmail: data.recoveryEmail,
  credentialProvider: "AGENTF_LOCAL",
  userRole: "AGENTF_FOOD",
});

/**
 * 로그인 API
 * @description 이메일/비밀번호로 로그인하고 accessToken을 저장
 */
export const loginAPI = async (formData: LoginFormData): Promise<User> => {
  try {
    const requestBody = toLoginAPIRequest(formData);

    const response = await fetch(`${BASE_URL}/api/v1/auth/sign-in`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("이메일 또는 비밀번호를 확인해주세요.");
    }

    // 헤더에서 accessToken 추출 및 저장
    const accessToken = response.headers.get("authorization");
    if (accessToken) {
      tokenManager.setAccessToken(accessToken);
      // 토큰에서 userRole 추출 및 저장
      tokenManager.extractAndSaveUserRole();
    }

    // 사용자 정보 가져오기
    const userResponse = await fetch(`${BASE_URL}/api/v1/user`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      credentials: "include",
    });

    if (!userResponse.ok) {
      await handleAPIError(
        userResponse,
        "사용자 정보를 가져오는데 실패했습니다."
      );
    }

    const userData: UserResponse = await userResponse.json();

    return {
      ...userData.data,
      credits: userData.data.credits ?? 0,
      membershipType: userData.data.membershipType ?? "FREE",
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("로그인 중 알 수 없는 오류가 발생했습니다.");
  }
};

/**
 * 회원가입 API
 */
export const signUpAPI = async (formData: SignUpFormData): Promise<void> => {
  try {
    const requestBody = toSignUpAPIRequest(formData);

    const response = await fetch(`${BASE_URL}/api/v1/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
      credentials: "include",
    });

    if (!response.ok) {
      await handleAPIError(response, "회원가입에 실패했습니다.");
    }
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("회원가입 중 알 수 없는 오류가 발생했습니다.");
  }
};

/**
 * 로그아웃 API
 */
export const logoutAPI = async (): Promise<void> => {
  try {
    const accessToken = tokenManager.getAccessToken();

    const response = await fetch(`${BASE_URL}/api/v1/auth/logout`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      credentials: "include",
    });

    if (!response.ok) {
      await handleAPIError(response, "로그아웃에 실패했습니다.");
    }

    // 토큰 및 사용자 역할 삭제
    tokenManager.clearToken();
    tokenManager.clearUserRole();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("로그아웃 중 알 수 없는 오류가 발생했습니다.");
  }
};

/**
 * 토큰 갱신 API
 */ export const refreshTokenAPI = async (): Promise<User> => {
  try {
    const accessToken = tokenManager.getAccessToken();

    const response = await fetch(`${BASE_URL}/api/v1/auth/reissue`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      credentials: "include",
    });

    if (!response.ok) {
      await handleAPIError(
        response,
        "자동 로그인에 실패했습니다. 다시 로그인해주세요."
      );
    }

    // 새 토큰 저장
    const newAccessToken = response.headers.get("authorization");
    if (newAccessToken) {
      tokenManager.setAccessToken(newAccessToken);
    }

    const userResponse = await fetch(`${BASE_URL}/api/v1/user`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${newAccessToken}`,
      },
      credentials: "include",
    });

    if (!userResponse.ok) {
      await handleAPIError(
        userResponse,
        "사용자 정보를 가져오는데 실패했습니다."
      );
    }

    const userData: UserResponse = await userResponse.json();

    return {
      ...userData.data,
      credits: userData.data.credits ?? 0,
      membershipType: userData.data.membershipType ?? "FREE",
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("토큰 갱신 중 알 수 없는 오류가 발생했습니다.");
  }
};

/**
 * 사용자 정보 조회 API
 */
export const fetchUserAPI = async (): Promise<User> => {
  try {
    const token = tokenManager.getAccessToken();

    if (!token) {
      throw new Error("인증 토큰이 없습니다.");
    }

    const response = await fetch(`${BASE_URL}/api/v1/user`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    });

    if (!response.ok) {
      await handleAPIError(response, "사용자 정보를 가져오는데 실패했습니다.");
    }

    const userData: UserResponse = await response.json();

    return {
      ...userData.data,
      credits: userData.data.credits ?? 0,
      membershipType: userData.data.membershipType ?? "FREE",
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("사용자 정보 조회 중 알 수 없는 오류가 발생했습니다.");
  }
};
