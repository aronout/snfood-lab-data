"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { useLogin } from "@/features/auth/api/use-auth";
import {
    type LoginFormData,
    loginSchema,
} from "@/features/auth/model/auth.schema";
import { CONTEXT_ERROR_MESSAGES, getUserFacingError } from "@/shared/lib/error";
import { tokenManager } from "@/shared/lib/token-manager";
import { Button } from "@/shared/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";

export const LoginView = () => {
    const router = useRouter();
    const { mutate: login, isPending } = useLogin();
    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState<string>("");

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        mode: "onChange",
    });

    const onSubmit = (data: LoginFormData) => {
        setServerError("");

        login(data, {
            onSuccess: () => {
                toast.success("로그인 성공", {
                    description: "로그인되었습니다.",
                });

                // 로그인 성공 후 역할에 따라 라우팅
                const userRole = tokenManager.getUserRole();

                if (userRole === "AGENTF_OFFLINE") {
                    // router.push("/pro");
                } else if (userRole === "AGENTF_ONLINE") {
                    router.push("/basic/analysis");
                } else {
                    router.push("/");
                }
            },
            onError: (error) => {
                const userError = getUserFacingError(
                    error,
                    CONTEXT_ERROR_MESSAGES.auth.login
                );
                setServerError(userError.message);
            },
        });
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-white">
            <div className="flex w-full max-w-md flex-col items-center gap-8 px-4">
                <Image
                    src="/logo/logo-large.svg"
                    alt="Chat Report Pro"
                    width={140}
                    height={51}
                />

                <div className="w-full space-y-6">
                    <h1 className="text-center text-2xl font-bold text-gray-800">
                        로그인
                    </h1>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="email">이메일</FieldLabel>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="example@email.com"
                                    aria-invalid={!!errors.email}
                                    {...register("email")}
                                />
                                <FieldError>{errors.email?.message}</FieldError>
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="password">비밀번호</FieldLabel>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="영문+숫자 포함 8자 이상 입력"
                                        aria-invalid={!!errors.password}
                                        className="pr-10"
                                        {...register("password")}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                <FieldError>{errors.password?.message}</FieldError>
                            </Field>
                        </FieldGroup>

                        {serverError && (
                            <div className="text-destructive text-center text-sm">
                                {serverError}
                            </div>
                        )}

                        <div className="flex justify-center gap-2 text-sm">
                            <Link href="/sign-up" className="text-primary hover:underline">
                                회원가입
                            </Link>
                            <span className="text-gray-400">|</span>
                            <Link
                                href="/forgot-email-authentication"
                                className="text-primary hover:underline"
                            >
                                이메일 찾기
                            </Link>
                            <span className="text-gray-400">|</span>
                            <Link
                                href="/forgot-password-authentication"
                                className="text-primary hover:underline"
                            >
                                비밀번호 초기화
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={!isValid || isPending}
                        >
                            {isPending ? (
                                <>
                                    <Loader2 className="animate-spin" />
                                    로그인 중...
                                </>
                            ) : (
                                "계속"
                            )}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
};
