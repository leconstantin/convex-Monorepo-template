import { getSessionCookie } from "better-auth/cookies";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const publicRoutes = ["/report"];

const authRoutes = ["/login", "/signup", "/verify-email"];

export default function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const path = url.pathname;

  const session = getSessionCookie(request);

  const isStart = path.startsWith("/reset-password");

  const isPublic = publicRoutes.includes(path) || isStart;

  const isAuthPage = authRoutes.includes(path);

  // 1. Public routes → always allowed
  if (isPublic) {
    return NextResponse.next();
  }

  // 2. If NOT logged in → block protected routes
  if (!(session || isAuthPage)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 3. If LOGGED IN → prevent accessing auth routes
  if (session && isAuthPage) {
    if (
      path === "/login" &&
      url.searchParams.get("error") === "access_denied"
    ) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!.*\\..*|_next|api/auth|api/webhook).*)", "/", "/trpc(.*)"],
};
