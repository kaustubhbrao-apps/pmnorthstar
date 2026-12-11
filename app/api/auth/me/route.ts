import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { AUTH_HINT_COOKIE, AUTH_HINT_COOKIE_OPTIONS } from "@/lib/auth-hint";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await getSession();
    const res = NextResponse.json({ user: user ?? null });
    // Keep the readable hint in step with the real session, so the client
    // can skip this call for signed-out visitors (see lib/auth-hint.ts).
    if (user) {
      res.cookies.set(AUTH_HINT_COOKIE, "1", AUTH_HINT_COOKIE_OPTIONS);
    } else {
      res.cookies.set(AUTH_HINT_COOKIE, "", { ...AUTH_HINT_COOKIE_OPTIONS, maxAge: 0 });
    }
    return res;
  } catch {
    return NextResponse.json({ user: null });
  }
}
