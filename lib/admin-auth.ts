import { cookies } from "next/headers";

const COOKIE_NAME = "avorgan_admin";
const ADMIN_TOKEN = "admin_authenticated";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "avorgan123";
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return token === ADMIN_TOKEN;
}

export function adminCookieOptions(maxAge = 60 * 60 * 24 * 7) {
  return {
    name: COOKIE_NAME,
    value: ADMIN_TOKEN,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

export function clearAdminCookieOptions() {
  return {
    name: COOKIE_NAME,
    value: "",
    httpOnly: true,
    path: "/",
    maxAge: 0,
  };
}
