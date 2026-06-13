import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { JwtSession } from "@/packages/auth2/server/jwtServices";
import CONFIG from "@/global/config";

const secret = CONFIG.SECRET_KEY;

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("session")?.value;
  const redirectTo = req.nextUrl.pathname;
  const mValue = req.nextUrl.searchParams.get("m");

  if (!token) {
    return redirectToLogin(redirectTo, mValue);
  }

  if (!secret) {
    throw new Error(
      "CRITICAL: NEXT_PUBLIC_SECRET_KEY is not defined in environment variables.",
    );
  }

  try {
    const sessionPayload = await new JwtSession(secret).decrypt(token);
    if (!sessionPayload) {
      return redirectToLogin(redirectTo, mValue);
    }

    const accessToken = sessionPayload?.accessToken;
    if (!accessToken) {
      return redirectToLogin(redirectTo, mValue);
    }

    return NextResponse.next();
  } catch (error) {
    return redirectToLogin(redirectTo, mValue);
  }
}

function redirectToLogin(redirectTo: string, mValue: string | null) {
  let newValue = Math.random().toString(36).substring(2, 15);
  if (newValue === mValue) {
    newValue = Math.random().toString(36).substring(2, 15);
  }

  const newUrl =
    CONFIG.DOMAINS.FRONTEND.replace(/\/$/, "") +
    CONFIG.AUTH.DEFAULT_LOGOUT_REDIRECT +
    `?&m=${encodeURIComponent(newValue)}&redirect=${encodeURIComponent(
      redirectTo,
    )}`;

  const response = NextResponse.redirect(new URL(newUrl), 308);
  response.cookies.set("session", "", { maxAge: 0 });
  return response;
}

export const config = {
  matcher: [
    "/account/:path*",
    "/analytics/:path*",
    "/email/:path*",
    "/home/:path*",
    "/lead/:path*",
    "/profile/:path*",
    "/resetPassword/:path*",
    "/task/:path*",
    "/teams/:path*",
    "/unauthorized/:path*",
    "/workplace/:path*",
  ],
};
