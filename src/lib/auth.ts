export const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? "AFB123";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "AFB123";

export const SESSION_COOKIE = "admin_session";
export const SESSION_VALUE = "AFB123-authenticated";

export function checkCredentials(username: string, password: string): boolean {
  return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
}
