import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "이메일을 입력하세요.")
    .email("유효한 이메일 형식을 입력하세요."),
  password: z
    .string()
    .min(1, "비밀번호를 입력하세요.")
    .min(8, "비밀번호는 8자 이상이어야 합니다.")
    .regex(/^(?=.*[A-Za-z])(?=.*\d)/, "영문과 숫자를 포함해야 합니다."),
});

export const signUpSchema = z.object({
  name: z.string().min(1, "이름을 입력하세요."),
  email: z
    .string()
    .min(1, "이메일을 입력하세요.")
    .email("유효한 이메일 형식을 입력하세요."),
  password: z
    .string()
    .min(1, "비밀번호를 입력하세요.")
    .min(8, "비밀번호는 8자 이상이어야 합니다.")
    .regex(/^(?=.*[A-Za-z])(?=.*\d)/, "영문과 숫자를 포함해야 합니다."),
  recoveryEmail: z
    .string()
    .min(1, "복구 이메일을 입력하세요.")
    .email("유효한 이메일 형식을 입력하세요."),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type SignUpFormData = z.infer<typeof signUpSchema>;
