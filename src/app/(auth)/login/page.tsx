import { LoginView } from "@/views/auth/LoginView"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Login - Snfood Lab Data",
    description: "Login to your account",
}

export default function LoginPage() {
    return <LoginView />
}
