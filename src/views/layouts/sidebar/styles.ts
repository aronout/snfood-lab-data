import { cn } from "@/shared/lib/utils";

export const getNavItemClass = (active: boolean, isCollapsed?: boolean) =>
  cn(
    "flex items-center font-bold rounded-md transition-colors w-full",
    "focus:outline-none focus:ring-2 focus:ring-sky-400",
    isCollapsed ? "justify-center px-2 py-2" : "gap-2 px-3 py-2",
    active
      ? "bg-[#F5F5F5] text-[#19191C] border border-[#E5E5E5]"
      : "text-[#666666] hover:bg-[#F5F5F5]"
  );

export const getSubNavItemClass = (active: boolean) =>
  cn(
    "flex items-center gap-2 pl-9 pr-3 py-2 text-sm rounded-md transition-colors",
    active
      ? "bg-[#E8F4FF] text-[#19191C] font-semibold"
      : "text-[#666666] hover:bg-[#F5F5F5]"
  );
