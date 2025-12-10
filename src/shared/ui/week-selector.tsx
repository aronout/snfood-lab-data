"use client";

import { useMemo } from "react";

import { useRouter } from "next/navigation";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { getIsoWeekCode, isoWeekToDateRange } from "@/shared/lib/dateUtils";

import { Button } from "./button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

interface WeekSelectorProps {
  currentWeekCode: string;
  basePath: string; // "/pro/report" or "/pro/brand-report"
  weeksCount?: number; // 표시할 주차 개수 (기본: 12주)
}

export function WeekSelector({
  currentWeekCode,
  basePath,
  weeksCount = 12,
}: WeekSelectorProps) {
  const router = useRouter();

  // 최근 N주 생성 (이번 주 제외, 지난 주부터)
  const weekOptions = useMemo(() => {
    const weeks = [];
    for (let i = 1; i <= weeksCount; i++) {
      const weekCode = getIsoWeekCode(new Date(), -i);
      const { start, end } = isoWeekToDateRange(weekCode);
      weeks.push({
        value: weekCode,
        label: `${weekCode} (${start} ~ ${end})`,
      });
    }
    return weeks;
  }, [weeksCount]);

  // 현재 주차의 인덱스
  const currentIndex = weekOptions.findIndex(
    (w) => w.value === currentWeekCode
  );

  // 이전/다음 주 이동
  const goToPreviousWeek = () => {
    const prevWeek = getIsoWeekCode(
      isoWeekToDateRange(currentWeekCode).start
        ? new Date(isoWeekToDateRange(currentWeekCode).start)
        : new Date(),
      -1
    );
    router.push(`${basePath}/${prevWeek}`);
  };

  const goToNextWeek = () => {
    const nextWeek = getIsoWeekCode(
      isoWeekToDateRange(currentWeekCode).start
        ? new Date(isoWeekToDateRange(currentWeekCode).start)
        : new Date(),
      1
    );
    router.push(`${basePath}/${nextWeek}`);
  };

  const handleWeekChange = (weekCode: string) => {
    router.push(`${basePath}/${weekCode}`);
  };

  // 다음주 버튼 비활성화 (지난주가 최신이므로 인덱스 0에서 비활성화)
  const isNextDisabled = currentIndex === 0;

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="icon"
        onClick={goToPreviousWeek}
        className="h-9 w-9"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <Select value={currentWeekCode} onValueChange={handleWeekChange}>
        <SelectTrigger className="w-[280px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {weekOptions.map((week) => (
            <SelectItem key={week.value} value={week.value}>
              {week.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        size="icon"
        onClick={goToNextWeek}
        disabled={isNextDisabled}
        className="h-9 w-9"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
