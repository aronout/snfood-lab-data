"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { tokenManager } from "@/shared/lib/token-manager";

export function HomeView() {
    const router = useRouter();

    useEffect(() => {
        if (typeof window === "undefined") return;

        if (!tokenManager.hasValidToken()) {
            router.replace("/login");
            return;
        }

        const startRedirect = async () => {
            const role = tokenManager.getUserRole();

            if (role === "AGENTF_FOOD") {
                router.replace("/upload");
            }
        };

        startRedirect();
    }, [router]);

    return (
        <div className="flex min-h-screen items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    );
}
