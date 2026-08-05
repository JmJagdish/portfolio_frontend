import type { Admin } from "@/services/adminServices/admin.service";

const TOKEN_KEY = "admin_token";
const ADMIN_KEY = "admin_profile";

export function saveAdminSession(token: string, admin: Admin) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
}

export function getAdminSession() {
  if (typeof window === "undefined") return null;

  const token = localStorage.getItem(TOKEN_KEY);
  const adminValue = localStorage.getItem(ADMIN_KEY);

  if (!token || !adminValue) return null;

  try {
    return { token, admin: JSON.parse(adminValue) as Admin };
  } catch {
    clearAdminSession();
    return null;
  }
}

export function clearAdminSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ADMIN_KEY);
}
