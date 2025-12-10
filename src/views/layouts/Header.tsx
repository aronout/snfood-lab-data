"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { ChevronDown } from "lucide-react";

import { ReportHeaderLogo } from "@/shared/ui/Logo";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

interface ProHeaderProps {
  onLogout: () => void;
}

export default function Header({ onLogout }: ProHeaderProps) {
  const router = useRouter();

  return (
    <>
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#E5E5E5] bg-white">
        <div className="flex h-16 w-[200px] shrink-0 items-center justify-center border-b border-[#E5E5E5]">
          <ReportHeaderLogo />
        </div>

        <div className="flex w-full items-center justify-end gap-6 px-5">

          <Button
            variant="ghost"
            onClick={onLogout}
            className="rounded-lg px-3 py-2 text-sm font-bold text-[#ADAEB3]"
          >
            로그아웃
          </Button>
        </div>
      </header>
    </>
  );
}
