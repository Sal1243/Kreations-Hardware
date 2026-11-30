import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "kh_admin_session";
const SESSION_SECONDS = 60 * 60 * 8;

function signingSecret() {
  return process.env.ADMIN_SECRET || (process.env.NODE_ENV !== "production" ? process.env.ADMIN_PASSWORD : undefined) || "";
}

function signature(expires: string) {
  const secret = signingSecret();
  if (!secret) return "";
  return createHmac("sha256", secret).update(expires).digest("hex");
}

export function passwordConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && (process.env.ADMIN_SECRET || process.env.NODE_ENV !== "production"));
}

export function passwordMatches(password: string) {
  const expected = process.env.ADMIN_PASSWORD ?? "";
  if (!expected || !passwordConfigured()) return false;
  const left = Buffer.from(password);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function setAdminCookie(response: NextResponse) {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  response.cookies.set(COOKIE_NAME, `${expires}.${signature(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export function clearAdminCookie(response: NextResponse) {
  response.cookies.set(COOKIE_NAME, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
}

function isValidToken(token: string | undefined) {
  if (!token || !signingSecret()) return false;
  const [expires, provided] = token.split(".");
  if (!expires || !provided || Number(expires) < Date.now()) return false;
  const expected = signature(expires);
  const left = Buffer.from(provided);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function isAdminSession() {
  const jar = await cookies();
  return isValidToken(jar.get(COOKIE_NAME)?.value);
}

export function requestIsAdmin(request: NextRequest) {
  return isValidToken(request.cookies.get(COOKIE_NAME)?.value);
}
