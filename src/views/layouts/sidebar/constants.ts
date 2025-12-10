import type { NavItem } from "./types";

export const NAV_ITEMS: NavItem[] = [
  {
    href: "/pro/chat",
    label: "새 채팅",
    icon: "/pro/layout/icon-1.svg",
    pathPrefix: "/pro/chat",
  },
  {
    href: "/pro/brand-report",
    label: "브랜드 리포트",
    icon: "/pro/layout/icon-2.svg",
    pathPrefix: "/pro/brand-report",
  },
  {
    href: "/pro/report",
    label: "매장 별 리포트",
    icon: "/pro/layout/icon-3.svg",
    pathPrefix: "/pro/report",
  },
  {
    href: "/pro/map-report",
    label: "지역별 리포트",
    icon: "/pro/layout/icon-4.svg",
    pathPrefix: "/pro/map-report",
  },
  {
    href: "/pro/reorder",
    label: "리오더 추천",
    icon: "/pro/layout/icon-5.svg",
    pathPrefix: "/pro/reorder",
    subItems: [
      {
        href: "/pro/regular-reorder",
        label: "일반 리오더",
      },
      {
        href: "/pro/reorder",
        label: "신상품 리오더",
      },
    ],
  },
  {
    href: "/pro/brand-comparison",
    label: "상품 비교 리포트",
    icon: "/pro/layout/icon-6.svg",
    pathPrefix: "/pro/brand-comparison",
  },
];
