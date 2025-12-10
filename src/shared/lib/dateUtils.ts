export function getIsoWeekCode(from = new Date(), offsetWeeks = 0) {
  const date = new Date(
    Date.UTC(
      from.getFullYear(),
      from.getMonth(),
      from.getDate() + offsetWeeks * 7
    )
  );
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(
    ((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  );
  const year = date.getUTCFullYear();
  return `${year}W${String(weekNo).padStart(2, "0")}`;
}

export function isoWeekToDateRange(weekCode?: string) {
  if (!weekCode) return { start: "", end: "" };
  const m = /^(\d{4})W(\d{2})$/.exec(weekCode);
  if (!m) return { start: "", end: "" };
  const year = Number(m[1]);
  const week = Number(m[2]);
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const day = jan4.getUTCDay() || 7;
  const week1Monday = new Date(jan4);
  week1Monday.setUTCDate(jan4.getUTCDate() - day + 1);
  const monday = new Date(week1Monday);
  monday.setUTCDate(week1Monday.getUTCDate() + (week - 1) * 7);
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { start: fmt(monday), end: fmt(sunday) };
}

const formatKoreanDate = (date: Date) => {
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  return `${month}월 ${day}일`;
};

export function formatKoreanDateRange(startIso: string, endIso: string) {
  if (!startIso || !endIso) return "";
  const startDate = new Date(`${startIso}T00:00:00Z`);
  const endDate = new Date(`${endIso}T00:00:00Z`);

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return "";
  }

  const startLabel = formatKoreanDate(startDate);
  const endLabel = formatKoreanDate(endDate);

  return `${startLabel} ~ ${endLabel}`;
}
