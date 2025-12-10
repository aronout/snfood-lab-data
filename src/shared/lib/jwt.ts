export type JwtPayload = {
  exp?: number;
  roles?: string[];
  [key: string]: unknown;
};

export const normalizeToken = (token?: string) => {
  if (!token) return "";
  const t = token.trim();
  return t.startsWith("Bearer ") ? t.slice(7) : t;
};

export const parseJwt = <T = JwtPayload>(token?: string): T | null => {
  const raw = normalizeToken(token);
  if (!raw) return null;
  const parts = raw.split(".");
  if (parts.length < 2) return null;
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
};

export const isJwtExpired = (token?: string, skewSeconds = 30): boolean => {
  const payload = parseJwt<JwtPayload>(token);
  if (!payload?.exp) return true;
  const now = Math.floor(Date.now() / 1000);
  return payload.exp <= now + skewSeconds;
};

export const getPrimaryRoleFromJwt = (token?: string): string | null => {
  const payload = parseJwt<JwtPayload>(token);
  return payload?.roles?.[0] ?? null;
};

export { isJwtExpired as isExpired };
